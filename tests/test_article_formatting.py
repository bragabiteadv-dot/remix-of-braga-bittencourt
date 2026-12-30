import asyncio, json, os, subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright, expect
ROOT=Path('/tmp/browser/article-formatting-regression')
ROOT.mkdir(parents=True,exist_ok=True)
DATA=json.loads(subprocess.check_output(['bun','-e', 'import {ARTICLES} from "./src/lib/articles"; import {formatArticle,articleTopics,blockLabel} from "./src/lib/article-formatting"; console.log(JSON.stringify(ARTICLES.map(a=>({id:a.id,slug:a.slug,title:a.title,blocks:formatArticle(a),topics:articleTopics(formatArticle(a)).map(b=>({anchor:b.anchor,text:blockLabel(b)}))}))));'],text=True))
BASE=json.load(open('tests/fixtures/article-formatting-baseline.json'))['articles']
SIGNATURE='Artigo escrito pelo advogado fundador e especialista Dr. Carlos Javét Braga Bitencourt.'
expect.set_options(timeout=15000)
async def main():
 errors=[]
 def attach(page):
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda m:print('CONSOLE ERROR:',m.text[:2500]) if m.type=='error' else None)
  page.on('response',lambda r:errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 and urlsplit(r.url).netloc=='localhost:8080' and not(r.status==504 and '/node_modules/.vite/' in r.url) else None)
  page.on('requestfailed',lambda r:errors.append(f'REQFAIL {r.url}') if 'ERR_ABORTED' not in (r.failure or '') and urlsplit(r.url).netloc=='localhost:8080' else None)
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  context=await browser.new_context(viewport={'width':1280,'height':1800})
  context.on('page',attach)
  page=await context.new_page()
  try:
   mode=os.environ.get('CHECK_MODE','all')
   data=[a for a in DATA if a['id'] in ['1','3','20','13']] if mode=='pilot' else DATA
   for size in ([{'width':1280,'height':1800}] if mode=='pilot' else [{'width':1280,'height':1800},{'width':390,'height':844}]):
    await page.set_viewport_size(size)
    for a in data:
     r=await page.goto('http://localhost:8080/artigos/'+a['slug'],wait_until='domcontentloaded')
     assert r.status==200
     await expect(page.get_by_role('heading',name=a['title'],exact=True,level=1)).to_be_visible()
     body=page.get_by_test_id('article-content')
     await expect(body.get_by_text(SIGNATURE,exact=True)).to_have_count(1)
     text=await body.inner_text()
     assert 'Extracted images' not in text and 'parsed-documents://' not in text and 'Fernanda' not in text
     assert text.count('Artigo escrito')==1
     expected=next(b for b in BASE if b['id']==a['id'])
     assert await page.title()==expected['searchTitle']
     assert await page.locator('meta[name="description"]').get_attribute('content')==expected['searchDescription']
     assert await page.locator('link[rel="canonical"]').get_attribute('href')=='https://bragabitencourt.com/artigos/'+a['slug']
     schema=await page.locator('script[type="application/ld+json"]').all_text_contents()
     schemas=[json.loads(x) for x in schema]
     for saved in expected['schemas']:
      if saved.get('@type')=='Article':
       actual=next(x for x in schemas if x.get('@type')=='Article')
       assert {k:v for k,v in actual.items() if k!='image'}=={k:v for k,v in saved.items() if k!='image'}
      else: assert saved in schemas
     image=page.locator('header').filter(has=page.get_by_role('heading',name=a['title'],exact=True,level=1)).get_by_role('img')
     await expect(image).to_be_visible()
     await expect(image).to_have_js_property('complete',True)
     assert await image.evaluate('(img)=>img.naturalWidth')>0
     stats=await body.evaluate('el=>({empty: [...el.querySelectorAll("p,h2,h3,li")].filter(x=>!x.textContent.trim()).length,overflow:document.documentElement.scrollWidth>window.innerWidth,sign:[...el.querySelectorAll("p")].find(p=>p.dataset.articleSignature)?.textContent,headingSizes:[...el.querySelectorAll("h2")].map(x=>getComputedStyle(x).fontSize),subSizes:[...el.querySelectorAll("h3")].map(x=>getComputedStyle(x).fontSize)})')
     assert stats['empty']==0 and not stats['overflow'],stats
     rules=await body.evaluate('el=>[...el.children].filter(x=>getComputedStyle(x).borderTopWidth!=="0px").map(x=>({border:getComputedStyle(x).borderTopWidth,pad:getComputedStyle(x).paddingTop}))')
     assert all(x=={'border':'1px','pad':'24px'} for x in rules),rules
     assert all(s==('24px' if size['width']==1280 else '20px') for s in stats['headingSizes']),stats
     assert all(s==('16px' if size['width']==1280 else '15px') for s in stats['subSizes']),stats
     nav=page.get_by_role('navigation',name='Tópicos do artigo',exact=True)
     links=nav.get_by_role('link')
     await expect(links).to_have_count(len(a['topics']))
     for topic in a['topics']:
      await expect(nav.get_by_role('link',name=topic['text'],exact=True)).to_have_attribute('href','#'+topic['anchor'])
     # Source-approved rendered text, not only successful HTTP responses.
     for block in a['blocks']:
      assert block['text'] in text, (a['id'],block['key'],block['text'][:90])
     if a['id'] in ['1','3','20','13']:
      await page.screenshot(path=str(ROOT/f"article-{a['id']}-{size['width']}-top.png"))
      await body.get_by_text(SIGNATURE,exact=True).scroll_into_view_if_needed()
      await page.screenshot(path=str(ROOT/f"article-{a['id']}-{size['width']}-end.png"))
     print('OK:',a['id'],size['width'],'tópicos',len(a['topics']))
   # Exercise client interactions on the passport article: query, expansion, anchor navigation.
   a=next(a for a in DATA if a['id']=='20')
   await page.goto('http://localhost:8080/artigos/'+a['slug'],wait_until='domcontentloaded')
   search=page.get_by_role('textbox',name='Buscar tópico',exact=True)
   await expect(page.get_by_test_id('article-content')).to_have_attribute('data-interactive','true')
   await expect(search).to_be_visible()
   await search.fill('indispensável')
   nav=page.get_by_role('navigation',name='Tópicos do artigo',exact=True)
   await expect(nav.get_by_role('link')).to_have_count(1)
   target=next(t for t in a['topics'] if 'indispensável' in t['text'])
   await nav.get_by_role('link',name=target['text'],exact=True).click()
   await expect(page.get_by_test_id('article-content').get_by_role('heading',name=target['text'],exact=True)).to_be_in_viewport()
   await search.fill('')
   await expect(nav.get_by_role('link')).to_have_count(len(a['topics']))
   await page.get_by_role('button',name='Mostrar mais',exact=True).click()
   await expect(page.get_by_role('button',name='Mostrar menos',exact=True)).to_be_visible()
   await page.get_by_role('button',name='Mostrar menos',exact=True).click()
   await expect(page.get_by_role('button',name='Mostrar mais',exact=True)).to_be_visible()
   print('OK: busca, expansão e navegação do Sumário')
   if errors:raise AssertionError(errors[:8])
  except Exception:
   print('FAILED at',page.url)
   print(await page.locator('body').aria_snapshot())
   await page.screenshot(path=str(ROOT/'failure.png'))
   raise
  finally:await browser.close()
asyncio.run(main())
