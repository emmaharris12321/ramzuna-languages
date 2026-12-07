"""Smoke test a running Astro preview or deployed site; optional Python tooling.
Run: python3 -m pip install playwright
     python3 -m playwright install webkit
     python3 scripts/check-responsive-browser.py --url http://localhost:4321 --browser webkit
WebKit is a useful engine check, not native Safari/iPhone certification.
"""
import argparse
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--url', required=True, help='Running preview or deployed site URL')
parser.add_argument('--browser', choices=('webkit', 'chromium'), default='webkit')
args = parser.parse_args()
paths = ('/', '/about', '/our-approach', '/our-name', '/study-with-us', '/teach-with-us', '/resources', '/resources/scholarships', '/resources/german-async', '/get-involved', '/blog')
widths = (320, 375, 390, 430, 768, 1024, 1440)
failures = []
with sync_playwright() as playwright:
    browser = getattr(playwright, args.browser).launch()
    for width in widths:
        context = browser.new_context(viewport={'width': width, 'height': 844}, device_scale_factor=3 if width < 500 else 1, is_mobile=width < 500, has_touch=width < 500, reduced_motion='reduce')
        for path in paths:
            page = context.new_page()
            errors = []
            page.on('pageerror', lambda error: errors.append(str(error)))
            try:
                response = page.goto(args.url.rstrip('/') + path, wait_until='load', timeout=45000)
                if not response or not response.ok:
                    raise AssertionError(f'HTTP {response.status if response else "unknown"}')
                page.locator('main').wait_for(state='attached')
                page.evaluate('document.fonts.ready')
                size = page.evaluate('({page:document.documentElement.scrollWidth, viewport:innerWidth})')
                if size['page'] > size['viewport'] + 1:
                    raise AssertionError(f'page overflow: {size}')
                if path == '/':
                    page.wait_for_function("document.querySelector('.heritage-slide.active img')?.naturalWidth > 0")
                    assert page.locator('.heritage-slide img').count() == 1, 'Later images were inserted before navigation'
                    page.locator('[data-heritage-gallery] [data-next]').click()
                    page.wait_for_function("document.querySelector('.heritage-slide.active')?.dataset.photo === 'poetry'")
                    assert page.locator('.heritage-slide img').count() == 2, 'Unexpected number of inserted photographs'
                if errors:
                    raise AssertionError('; '.join(errors))
                print(f'PASS {width}px {path}')
            except Exception as error:
                failures.append(f'{width}px {path}: {error}')
                print(f'FAIL {failures[-1]}')
            finally:
                page.close()
        context.close()
    browser.close()
if failures:
    raise SystemExit('\n'.join(failures))
print(f'Passed {len(paths)*len(widths)} page/viewport smoke checks. Native Safari visual review is still required.')
