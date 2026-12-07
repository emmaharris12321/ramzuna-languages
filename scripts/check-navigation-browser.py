"""Check the built or deployed site with Playwright. Install the desired browser first.
python3 -m pip install playwright
python3 -m playwright install webkit
python3 scripts/check-navigation-browser.py --url http://localhost:4321 --browser webkit
This checks WebKit behaviour, not native iOS VoiceOver or full WCAG compliance.
"""
import argparse
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url', required=True)
parser.add_argument('--browser', choices=('chromium','webkit'), default='webkit')
args=parser.parse_args()
base=args.url.rstrip('/')
with sync_playwright() as p:
    browser=getattr(p,args.browser).launch()
    for width in (320,390,768,1024,1280,1440):
        page=browser.new_page(viewport={'width':width,'height':844},reduced_motion='reduce',has_touch=width<1280)
        page.add_init_script("try { localStorage.setItem('cookie-consent','essential'); localStorage.setItem('theme','light'); } catch {}")
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base+'/search?q=English+B1',wait_until='load')
        expect(page.locator('#site-search')).to_be_visible()
        expect(page.locator('#site-search-results li:not([hidden])').first).to_contain_text('English B1 Lesson Plan')
        page.locator('#site-query').fill('no_such_item_xyz')
        expect(page.locator('#site-search-empty')).to_be_visible()
        page.get_by_role('button',name='Clear search and filters').click()
        expect(page.locator('#site-search-results li:not([hidden])')).to_have_count(20)
        page.locator('#site-category').select_option('Scholarships')
        page.locator('#site-query').fill('France Excellence Eiffel Scholarship')
        expect(page.locator('#site-search-results li:not([hidden])').first).to_contain_text('Eiffel Scholarship')
        assert page.locator('#site-search-results li:not([hidden]) a').first.get_attribute('href').startswith('/resources/scholarships?q=')
        assert page.locator('#mobile-cta').count()==0
        if width<1280:
            menu=page.locator('[data-mobile-toggle]');menu.click()
            expect(menu).to_have_attribute('aria-expanded','true')
            submenu=page.locator('[data-mobile-submenu-toggle]').first
            submenu.click();expect(submenu).to_have_attribute('aria-expanded','true')
            page.keyboard.press('Escape');expect(menu).to_have_attribute('aria-expanded','false')
        else:
            menu=page.locator('[data-desktop-toggle]').first;menu.focus();page.keyboard.press('Enter')
            expect(menu).to_have_attribute('aria-expanded','true')
            page.keyboard.press('Tab');page.keyboard.press('Escape')
            expect(menu).to_have_attribute('aria-expanded','false');expect(menu).to_be_focused()
        page.goto(base+'/our-name',wait_until='load')
        faq=page.locator('[data-faq-toggle]').first
        faq.click();expect(faq).to_have_attribute('aria-expanded','true')
        faq.click();expect(faq).to_have_attribute('aria-expanded','false')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),width
        assert not errors,errors
        page.close()
        print(f'PASS {width}px')
    browser.close()
