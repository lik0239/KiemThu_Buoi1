// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://hcmunre.edu.vn/don-vi/trung-tam-du-lieu-truyen-thong-va-thu-vien/';
const SCREENSHOT_DIR = path.join(__dirname, '..', 'screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

test.describe('Kiểm thử tự động trang Trung tâm Dữ liệu, Truyền thông và Thư viện - HCMUNRE', () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
    expect(response, 'Trang chính phải phản hồi HTTP').not.toBeNull();
    expect(response.status(), 'Trang chính phải trả về HTTP 200').toBe(200);
  });

  test('TC_01 [P1]: Kiểm tra liên kết "Tra cứu thư viện" (mở tab mới & tải trang đích)', async ({ page, context }) => {
    const libLink = page.locator('main a', { hasText: /Tra cứu thư viện/i }).first();
    await expect(libLink).toBeVisible();
    await expect(libLink).toHaveAttribute('target', '_blank');

    const href = await libLink.getAttribute('href');
    console.log('[TC_01] href =', href);
    expect(href).toContain('lib.hcmunre.edu.vn');

    const [newPage] = await Promise.all([
      context.waitForEvent('page', { timeout: 20000 }),
      libLink.click(),
    ]);

    let status = null;
    let loadError = null;
    try {
      const resp = await newPage.waitForEvent('response', (r) => r.url().includes('lib.hcmunre.edu.vn'), { timeout: 20000 }).catch(() => null);
      await newPage.waitForLoadState('domcontentloaded', { timeout: 25000 });
      status = resp ? resp.status() : null;
    } catch (err) {
      loadError = err.message;
    }

    await newPage.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_01_tra_cuu_thu_vien.png'), fullPage: false }).catch(() => {});
    const targetUrl = newPage.url();
    const targetTitle = await newPage.title().catch(() => '');
    console.log(`[TC_01] Tab mới URL=${targetUrl} | Title="${targetTitle}" | Status=${status} | Error=${loadError}`);

    expect(loadError, `Không thể tải trang tra cứu thư viện: ${loadError}`).toBeNull();
    expect(targetUrl).toContain('lib.hcmunre.edu.vn');
    if (status !== null) {
      expect(status, `Trang tra cứu thư viện trả về lỗi HTTP ${status}`).toBeLessThan(400);
    }
    const bodyText = await newPage.locator('body').innerText().catch(() => '');
    expect(bodyText.length, 'Nội dung trang tra cứu thư viện không được rỗng').toBeGreaterThan(20);
    await newPage.close();
  });

  test('TC_02 [P1]: Kiểm tra chức năng Tìm kiếm bài viết ("Kho sách miễn phí" & "KH&CN")', async ({ page }) => {
    const keywords = ['Kho sách miễn phí', 'KH&CN'];

    for (const kw of keywords) {
      await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
      const searchBtn = page.locator('a.site-actions__search, button[aria-label="Tìm kiếm"]').first();
      await expect(searchBtn).toBeVisible();
      await searchBtn.click();

      const searchInput = page.locator('#hcmunre-search-input, input.site-search__input').first();
      await expect(searchInput).toBeVisible();
      await searchInput.fill(kw);

      const submitBtn = page.locator('button.site-search__submit').first();
      await Promise.all([
        page.waitForLoadState('domcontentloaded'),
        submitBtn.click(),
      ]);

      const currentUrl = page.url();
      const bodyText = await page.locator('main').innerText();
      console.log(`[TC_02] Keyword="${kw}" | URL=${currentUrl} | Found text length=${bodyText.length}`);

      if (kw === 'Kho sách miễn phí') {
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_02_tim_kiem.png'), fullPage: false });
      }

      expect(currentUrl).toContain('s=');
      expect(bodyText.toLowerCase()).toContain(kw.toLowerCase());
    }
  });

  test('TC_03 [P1]: Kiểm tra mục "Tin tức – Thông báo" (bài viết đầu tiên) & nút "Xem tất cả (75)"', async ({ page }) => {
    const newsSection = page.locator('.wp-block-hcmunre-unit-news').first();
    await newsSection.scrollIntoViewIfNeeded();
    await expect(newsSection).toBeVisible();

    const firstArticle = newsSection.locator('a').first();
    const articleTitle = (await firstArticle.innerText()).replace(/\s+/g, ' ').trim();
    const articleHref = await firstArticle.getAttribute('href');
    console.log(`[TC_03] Bài viết đầu tiên: "${articleTitle}" -> ${articleHref}`);

    await Promise.all([
      page.waitForLoadState('domcontentloaded'),
      firstArticle.click(),
    ]);
    await expect(page.locator('main')).toBeVisible();
    const detailHeading = (await page.locator('main h1').first().innerText()).trim();
    console.log(`[TC_03] Tiêu đề trang chi tiết: "${detailHeading}"`);
    expect(detailHeading.length).toBeGreaterThan(5);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_03_bai_viet_chi_tiet.png'), fullPage: false });

    // Quay lại và click 'Xem tất cả'
    await page.goBack({ waitUntil: 'domcontentloaded' });
    const viewAllLink = page.locator('.wp-block-hcmunre-unit-news a', { hasText: /Xem tất cả/i }).first();
    await viewAllLink.scrollIntoViewIfNeeded();
    await expect(viewAllLink).toBeVisible();
    const viewAllText = (await viewAllLink.innerText()).trim();
    console.log(`[TC_03] Nút xem tất cả: "${viewAllText}"`);

    await Promise.all([
      page.waitForLoadState('domcontentloaded'),
      viewAllLink.click(),
    ]);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_03_xem_tat_ca.png'), fullPage: false });
    expect(page.url()).toContain('tin-don-vi/trung-tam-du-lieu-truyen-thong-va-thu-vien');
    const listText = await page.locator('main').innerText();
    expect(listText.length).toBeGreaterThan(100);
  });

  test('TC_04 [P2]: Kiểm tra chuyển đổi ngôn ngữ VI / EN & không vỡ layout', async ({ page }) => {
    const enLink = page.locator('a.site-actions__lang, header a:has-text("EN")').first();
    await expect(enLink).toBeVisible();
    const enHref = await enLink.getAttribute('href');
    console.log(`[TC_04] EN href = ${enHref}`);

    await Promise.all([
      page.waitForLoadState('domcontentloaded'),
      enLink.click(),
    ]);

    const currentUrl = page.url();
    const htmlLang = await page.locator('html').getAttribute('lang');
    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth + 5;
    });
    const navText = (await page.locator('header').innerText()).replace(/\s+/g, ' ').trim();
    console.log(`[TC_04] URL=${currentUrl} | lang=${htmlLang} | overflow=${hasHorizontalOverflow} | header="${navText.slice(0, 120)}"`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_04_chuyen_ngu_EN.png'), fullPage: false });

    expect(currentUrl).toContain('/en');
    expect(hasHorizontalOverflow, 'Giao diện tiếng Anh không được tràn ngang (vỡ layout)').toBe(false);
    // Kiểm tra xem có giữ nguyên trang Trung tâm bằng tiếng Anh hay bị chuyển hướng về trang chủ /en/
    const isUnitPageTranslated = /trung-tam|library|center|data/i.test(currentUrl);
    console.log(`[TC_04] Giữ đúng trang đơn vị sau khi đổi sang EN: ${isUnitPageTranslated}`);
    expect(
      isUnitPageTranslated,
      `Khi chọn EN tại trang Trung tâm, hệ thống chuyển hướng về trang chủ (${currentUrl}) thay vì bản tiếng Anh của trang Trung tâm`
    ).toBe(true);
  });

  test('TC_05 [P3]: Kiểm tra thông tin Liên hệ (A203, 236B Lê Văn Sỹ) & trạng thái mục đang xây dựng', async ({ page }) => {
    const mainText = await page.locator('main').innerText();
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_05_lien_he_va_muc_xay_dung.png'), fullPage: true });

    // Kiểm tra thông tin liên hệ
    expect(mainText).toContain('A203');
    expect(mainText).toContain('236B Lê Văn Sỹ');

    // Ghi nhận trạng thái các mục đang xây dựng
    const hasIntroPlaceholder = /Giới thiệu[\s\S]{0,120}Nội dung đang được xây dựng/i.test(mainText);
    const hasFuncPlaceholder = /Chức năng – nhiệm vụ[\s\S]{0,120}Nội dung đang chờ đơn vị xác nhận/i.test(mainText);
    const hasLeaderPlaceholder = /Lãnh đạo đơn vị[\s\S]{0,120}Nội dung đang được xây dựng/i.test(mainText);

    console.log(`[TC_05] Giới thiệu đang xây dựng: ${hasIntroPlaceholder}`);
    console.log(`[TC_05] Chức năng - nhiệm vụ chờ xác nhận: ${hasFuncPlaceholder}`);
    console.log(`[TC_05] Lãnh đạo đơn vị đang xây dựng: ${hasLeaderPlaceholder}`);

    expect(hasIntroPlaceholder).toBe(true);
    expect(hasFuncPlaceholder).toBe(true);
    expect(hasLeaderPlaceholder).toBe(true);
  });

  test('TC_06 [P1 - Negative]: Kiểm tra tìm kiếm với từ khóa không tồn tại', async ({ page }) => {
    const searchBtn = page.locator('a.site-actions__search, button[aria-label="Tìm kiếm"]').first();
    await searchBtn.click();

    const searchInput = page.locator('#hcmunre-search-input, input.site-search__input').first();
    await searchInput.fill('xyz_khong_ton_tai_99999');

    const submitBtn = page.locator('button.site-search__submit').first();
    const [resp] = await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      submitBtn.click(),
    ]);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_06_tim_kiem_khong_ket_qua.png'), fullPage: false });
    const status = resp ? resp.status() : 200;
    const bodyText = await page.locator('main').innerText();
    console.log(`[TC_06] Status=${status} | Snippet="${bodyText.replace(/\s+/g, ' ').slice(0, 180)}"`);

    expect(status).toBeLessThan(500);
    expect(bodyText).toMatch(/chưa có nội dung phù hợp|không tìm thấy|không có kết quả|0 kết quả|rất tiếc/i);
  });

  test('TC_07 [P2]: Kiểm tra liên kết "Cổng thông tin sinh viên" & "Cổng thông tin đào tạo"', async ({ page, request }) => {
    const svLink = page.locator('a', { hasText: /Cổng thông tin sinh viên/i }).first();
    const dtLink = page.locator('a', { hasText: /Cổng thông tin đào tạo/i }).first();

    await expect(svLink).toHaveAttribute('target', '_blank');
    await expect(dtLink).toHaveAttribute('target', '_blank');

    const svHref = await svLink.getAttribute('href');
    const dtHref = await dtLink.getAttribute('href');
    console.log(`[TC_07] SV=${svHref} | DT=${dtHref}`);

    const svResp = await request.get(svHref, { ignoreHTTPSErrors: true, timeout: 20000 });
    const dtResp = await request.get(dtHref, { ignoreHTTPSErrors: true, timeout: 20000 });
    console.log(`[TC_07] Status SV=${svResp.status()} | Status DT=${dtResp.status()}`);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_07_cong_thong_tin.png'), fullPage: false });
    expect(svResp.status(), 'Cổng thông tin sinh viên phải hoạt động').toBeLessThan(400);
    expect(dtResp.status(), 'Cổng thông tin đào tạo phải hoạt động').toBeLessThan(400);
  });

  test('TC_08 [P2]: Kiểm tra thanh điều hướng chính & tiêu đề trang Trung tâm', async ({ page }) => {
    const h1 = page.locator('main h1').first();
    await expect(h1).toBeVisible();
    await expect(h1).toContainText('Trung tâm Dữ liệu, Truyền thông và Thư viện');

    const headerLinks = page.locator('header a');
    const count = await headerLinks.count();
    console.log(`[TC_08] Số liên kết trong Header: ${count}`);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_08_dieu_huong_header.png'), fullPage: false });

    expect(count).toBeGreaterThan(10);
    await expect(page.locator('header a', { hasText: 'Giới thiệu' }).first()).toBeAttached();
    await expect(page.locator('header a', { hasText: 'Đào tạo' }).first()).toBeAttached();
    await expect(page.locator('header a', { hasText: 'Sinh viên' }).first()).toBeAttached();
  });

  test('TC_09 [P3]: Kiểm tra khu vực "Đối tác – Nhà tài trợ" & hình ảnh không bị lỗi', async ({ page, request }) => {
    const partnerHeading = page.locator('h2', { hasText: /Đối tác – Nhà tài trợ/i }).first();
    await partnerHeading.scrollIntoViewIfNeeded();
    await expect(partnerHeading).toBeVisible();
    await page.waitForTimeout(2000);

    const viewAllPartners = page.locator('a', { hasText: /Xem tất cả đối tác/i }).first();
    await expect(viewAllPartners).toBeVisible();
    const href = await viewAllPartners.getAttribute('href');
    console.log(`[TC_09] Link đối tác: ${href}`);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_09_doi_tac.png'), fullPage: false });

    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('img'))
        .filter((img) => img.offsetParent !== null && (!img.complete || img.naturalWidth === 0))
        .map((img) => img.src);
    });
    for (const src of brokenImages) {
      const r = await request.get(src, { ignoreHTTPSErrors: true }).catch(() => null);
      console.log(`[TC_09] Kiểm tra HTTP ảnh ${src} -> ${r ? r.status() : 'ERR'}`);
    }
    console.log(`[TC_09] Số ảnh lỗi (broken images): ${brokenImages.length}`, brokenImages);
    expect(brokenImages.length, `Phát hiện ảnh không tải được: ${brokenImages.join(', ')}`).toBe(0);
  });

  test('TC_10 [P3]: Kiểm tra Footer & các nút liên hệ nhanh (Gọi / Zalo / Email)', async ({ page }) => {
    const footer = page.locator('footer').first();
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toBeVisible();

    const telLink = page.locator('a[href^="tel:"]').first();
    const zaloLink = page.locator('a[href*="zalo.me"]').first();
    const mailLink = page.locator('a[href^="mailto:"]').first();

    await expect(telLink).toBeAttached();
    await expect(zaloLink).toBeAttached();
    await expect(mailLink).toBeAttached();

    console.log('[TC_10] Tel:', await telLink.getAttribute('href'));
    console.log('[TC_10] Zalo:', await zaloLink.getAttribute('href'));
    console.log('[TC_10] Mail:', await mailLink.getAttribute('href'));

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_10_footer_lien_he.png'), fullPage: false });

    expect(await telLink.getAttribute('href')).toContain('02838443006');
    expect(await mailLink.getAttribute('href')).toContain('info@hcmunre.edu.vn');
  });
});
