# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hcmunre.spec.js >> Kiểm thử tự động trang Trung tâm Dữ liệu, Truyền thông và Thư viện - HCMUNRE >> TC_04 [P2]: Kiểm tra chuyển đổi ngôn ngữ VI / EN & không vỡ layout
- Location: tests\hcmunre.spec.js:129:3

# Error details

```
Error: Khi chọn EN tại trang Trung tâm, hệ thống chuyển hướng về trang chủ (https://hcmunre.edu.vn/en/) thay vì bản tiếng Anh của trang Trung tâm

expect(received).toBe(expected) // Object.is equality

Expected: true
Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to content" [ref=f1e2] [cursor=pointer]:
    - /url: "#wp--skip-link--target"
  - generic [ref=f1e3]:
    - banner [ref=f1e4]:
      - generic [ref=f1e6]:
        - navigation "Audiences" [ref=f1e7]:
          - list [ref=f1e8]:
            - listitem [ref=f1e9]:
              - link "Prospective Students" [ref=f1e10] [cursor=pointer]:
                - /url: nganh-dao-tao/
            - listitem [ref=f1e11]:
              - link "International Students" [ref=f1e12] [cursor=pointer]:
                - /url: international/international-students/
            - listitem [ref=f1e13]:
              - link "Alumni" [ref=f1e14] [cursor=pointer]:
                - /url: alumni/
        - navigation "Language" [ref=f1e15]:
          - list [ref=f1e16]:
            - listitem [ref=f1e17]:
              - link "VI" [ref=f1e18] [cursor=pointer]:
                - /url: /
            - listitem [ref=f1e19]:
              - link "EN" [ref=f1e20] [cursor=pointer]:
                - /url: ""
      - generic [ref=f1e22]:
        - link "Ho Chi Minh City University of Natural Resources and Environment (HCMUNRE) Trường Đại học Tài nguyên và Môi trường Thành phố Hồ Chí Minh" [ref=f1e23] [cursor=pointer]:
          - /url: ""
          - generic [ref=f1e25]:
            - generic [ref=f1e26]:
              - generic [ref=f1e27]: Ho Chi Minh City University of
              - generic [ref=f1e28]: Natural Resources and Environment (HCMUNRE)
            - generic [ref=f1e29]: Trường Đại học Tài nguyên và Môi trường Thành phố Hồ Chí Minh
        - link "Search" [ref=f1e31] [cursor=pointer]:
          - /url: "?s"
      - navigation "Main menu" [ref=f1e36]:
        - list [ref=f1e37]:
          - listitem [ref=f1e38]:
            - group [ref=f1e39]:
              - generic "About" [ref=f1e40] [cursor=pointer]
          - listitem [ref=f1e43]:
            - group [ref=f1e44]:
              - generic "Academics" [ref=f1e45] [cursor=pointer]
          - listitem [ref=f1e48]:
            - group [ref=f1e49]:
              - generic "Research" [ref=f1e50] [cursor=pointer]
          - listitem [ref=f1e53]:
            - group [ref=f1e54]:
              - generic "International" [ref=f1e55] [cursor=pointer]
          - listitem [ref=f1e58]:
            - link "News & Events" [ref=f1e59] [cursor=pointer]:
              - /url: news-events/
          - listitem [ref=f1e60]:
            - link "Contact" [ref=f1e61] [cursor=pointer]:
              - /url: contact/
    - main [ref=f1e62]:
      - region "Thư chúc mừng của Bộ trưởng Bộ Nông nghiệp và Môi trường" [ref=f1e63]:
        - generic [ref=f1e64]:
          - generic [ref=f1e65]:
            - paragraph [ref=f1e66]: Kỷ niệm 50 năm xây dựng và phát triển · 15 năm thành lập Trường
            - heading "Thư chúc mừng của Bộ trưởng Bộ Nông nghiệp và Môi trường" [level=2] [ref=f1e67]
            - blockquote [ref=f1e68]:
              - paragraph [ref=f1e69]: “Bộ Nông nghiệp và Môi trường sẽ tiếp tục quan tâm, đồng hành, tạo điều kiện để Nhà trường phát huy tiềm năng, thế mạnh, hoàn thành tốt sứ mệnh được giao.”
              - generic [ref=f1e70]:
                - strong [ref=f1e71]: Đồng chí Trịnh Việt Hùng
                - text: Ủy viên Ban Chấp hành Trung ương Đảng, Bộ trưởng Bộ Nông nghiệp và Môi trường
            - generic [ref=f1e72]:
              - link "Đọc toàn văn thư" [ref=f1e74] [cursor=pointer]:
                - /url: /thu-chuc-mung-cua-bo-truong-bo-nong-nghiep-va-moi-truong-50-nam/
              - link "Xem bản gốc (PDF) (mở tab mới)" [ref=f1e76] [cursor=pointer]:
                - /url: /wp-content/uploads/2026/11/thu-chuc-mung-bo-truong-50-nam-hcmunre.pdf
                - text: Xem bản gốc (PDF)
                - generic [ref=f1e77]: (mở tab mới)
          - link [ref=f1e79] [cursor=pointer]:
            - /url: /wp-content/uploads/2026/11/thu-chuc-mung-bo-truong-50-nam-hcmunre.pdf
            - img "Trang đầu Thư chúc mừng của Bộ trưởng — xem bản gốc PDF (mở tab mới)" [ref=f1e80]
      - generic [ref=f1e81]:
        - img "Cơ sở Nhà Bè – Trường Đại học Tài nguyên và Môi trường TP. Hồ Chí Minh" [ref=f1e83]
        - generic [ref=f1e84]:
          - paragraph [ref=f1e85]: Thành lập năm 1976
          - heading "Giáo dục toàn diện – Phát triển bền vững – Hội nhập quốc tế" [level=1] [ref=f1e86]:
            - generic [ref=f1e87]: Giáo dục toàn diện
            - generic [ref=f1e88]: –
            - generic [ref=f1e89]: Phát triển bền vững
            - generic [ref=f1e90]: –
            - generic [ref=f1e91]: Hội nhập quốc tế
          - paragraph [ref=f1e92]: HCMUNRE – Trung tâm đào tạo, nghiên cứu khoa học và chuyển giao công nghệ hàng đầu, vì sự phát triển bền vững tài nguyên, môi trường và cộng đồng.
          - generic [ref=f1e93]:
            - link "Tuyển sinh" [ref=f1e95] [cursor=pointer]:
              - /url: https://tuyensinh.hcmunre.edu.vn/
            - link "Ngành đào tạo" [ref=f1e97] [cursor=pointer]:
              - /url: /nganh-dao-tao/
      - generic [ref=f1e99]:
        - heading "Con số ấn tượng" [level=2] [ref=f1e100]
        - list [ref=f1e102]:
          - listitem [ref=f1e103]:
            - generic [ref=f1e104]: "50"
            - generic [ref=f1e105]: years of development
          - listitem [ref=f1e106]:
            - generic [ref=f1e107]: 8,000+
            - generic [ref=f1e108]: students and learners
          - listitem [ref=f1e109]:
            - generic [ref=f1e110]: "20"
            - generic [ref=f1e111]: undergraduate programs in 10 fields
          - listitem [ref=f1e112]:
            - generic [ref=f1e113]: "8"
            - generic [ref=f1e114]: master's programs
          - listitem [ref=f1e115]:
            - generic [ref=f1e116]: "12"
            - generic [ref=f1e117]: accredited programs
      - generic [ref=f1e119]:
        - heading "Tin nổi bật" [level=2] [ref=f1e121]
        - list [ref=f1e123]:
          - listitem [ref=f1e124]:
            - figure [ref=f1e125]:
              - link [ref=f1e126] [cursor=pointer]:
                - /url: hcmunre-holds-the-2026-graduation-ceremony-round-2-for-masters-engineer-and-bachelors-graduates/
                - img "HCMUNRE holds the 2026 Graduation Ceremony (Round 2) for Master’s, Engineer and Bachelor’s graduates." [ref=f1e127]
            - time [ref=f1e129]: October 5, 2026
            - heading [level=3] [ref=f1e130]:
              - link "HCMUNRE holds the 2026 Graduation Ceremony (Round 2) for Master’s, Engineer and Bachelor’s graduates." [ref=f1e131] [cursor=pointer]:
                - /url: hcmunre-holds-the-2026-graduation-ceremony-round-2-for-masters-engineer-and-bachelors-graduates/
          - listitem [ref=f1e132]:
            - figure [ref=f1e133]:
              - link [ref=f1e134] [cursor=pointer]:
                - /url: hcmunre-signs-memorandum-of-understanding-with-trent-university-canada/
                - img "HCMUNRE Signs Memorandum of Understanding with Trent University, Canada" [ref=f1e135]
            - time [ref=f1e137]: October 11, 2026
            - heading [level=3] [ref=f1e138]:
              - link "HCMUNRE Signs Memorandum of Understanding with Trent University, Canada" [ref=f1e139] [cursor=pointer]:
                - /url: hcmunre-signs-memorandum-of-understanding-with-trent-university-canada/
      - generic [ref=f1e140]:
        - heading "Truy cập nhanh" [level=2] [ref=f1e141]
        - list [ref=f1e142]:
          - listitem [ref=f1e143]:
            - link "Tuyển sinh" [ref=f1e144] [cursor=pointer]:
              - /url: https://tuyensinh.hcmunre.edu.vn/
          - listitem [ref=f1e150]:
            - link "Ngành đào tạo" [ref=f1e151] [cursor=pointer]:
              - /url: /nganh-dao-tao/
          - listitem [ref=f1e157]:
            - link "Sự kiện" [ref=f1e158] [cursor=pointer]:
              - /url: /su-kien/
          - listitem [ref=f1e164]:
            - link "Văn bản – Biểu mẫu" [ref=f1e165] [cursor=pointer]:
              - /url: /van-ban/
          - listitem [ref=f1e171]:
            - link "Thông báo" [ref=f1e172] [cursor=pointer]:
              - /url: "#"
          - listitem [ref=f1e177]:
            - link "Liên hệ" [ref=f1e178] [cursor=pointer]:
              - /url: "#"
      - generic [ref=f1e184]:
        - heading "Ngành đào tạo" [level=2] [ref=f1e186]
        - list [ref=f1e188]:
          - listitem [ref=f1e189]:
            - heading [level=3] [ref=f1e190]:
              - link "Business Administration" [ref=f1e191] [cursor=pointer]:
                - /url: nganh-dao-tao/business-administration/
          - listitem [ref=f1e192]:
            - heading [level=3] [ref=f1e193]:
              - link "Climate Change" [ref=f1e194] [cursor=pointer]:
                - /url: nganh-dao-tao/climate-change/
          - listitem [ref=f1e195]:
            - heading [level=3] [ref=f1e196]:
              - link "Environmental Engineering Technology" [ref=f1e197] [cursor=pointer]:
                - /url: nganh-dao-tao/environmental-engineering-technology/
          - listitem [ref=f1e198]:
            - heading [level=3] [ref=f1e199]:
              - link "Geodesy and Cartography Engineering" [ref=f1e200] [cursor=pointer]:
                - /url: nganh-dao-tao/geodesy-and-cartography-engineering/
          - listitem [ref=f1e201]:
            - heading [level=3] [ref=f1e202]:
              - link "Geology" [ref=f1e203] [cursor=pointer]:
                - /url: nganh-dao-tao/geology/
          - listitem [ref=f1e204]:
            - heading [level=3] [ref=f1e205]:
              - link "Information Systems" [ref=f1e206] [cursor=pointer]:
                - /url: nganh-dao-tao/information-systems/
        - link "Xem tất cả ngành đào tạo" [ref=f1e209] [cursor=pointer]:
          - /url: /nganh-dao-tao/
    - region "Partners & Sponsors" [ref=f1e210]:
      - generic [ref=f1e211]:
        - heading "Partners & Sponsors" [level=2] [ref=f1e212]
        - list [ref=f1e213]:
          - listitem [ref=f1e214]:
            - generic "HD SAISON" [ref=f1e215]:
              - img "HD SAISON" [ref=f1e216]
          - listitem [ref=f1e217]:
            - generic "Dương Nhật" [ref=f1e218]:
              - img "Dương Nhật" [ref=f1e219]
          - listitem [ref=f1e220]:
            - generic "Báo Tuổi Trẻ" [ref=f1e221]:
              - img "Báo Tuổi Trẻ" [ref=f1e222]
        - paragraph [ref=f1e223]:
          - link "All partners →" [ref=f1e224] [cursor=pointer]:
            - /url: /doi-tac-nha-tai-tro/
    - contentinfo [ref=f1e225]:
      - generic [ref=f1e227]:
        - paragraph [ref=f1e228]:
          - strong [ref=f1e229]: Ho Chi Minh City University ofNatural Resources and Environment
        - list [ref=f1e231]:
          - listitem [ref=f1e232]:
            - generic [ref=f1e235]:
              - text: "Phone:"
              - link "028.38443006" [ref=f1e236] [cursor=pointer]:
                - /url: tel:02838443006
          - listitem [ref=f1e237]:
            - generic [ref=f1e240]:
              - text: "Zalo:"
              - link "0838443006" [ref=f1e241] [cursor=pointer]:
                - /url: https://zalo.me/0838443006
          - listitem [ref=f1e242]:
            - generic [ref=f1e246]:
              - text: "Email:"
              - link "info@hcmunre.edu.vn" [ref=f1e247] [cursor=pointer]:
                - /url: mailto:info@hcmunre.edu.vn
          - listitem [ref=f1e248]:
            - generic [ref=f1e252]:
              - strong [ref=f1e253]: Main campus
              - text: ": 236B Le Van Sy Street, Tan Son Hoa Ward, Ho Chi Minh City"
          - listitem [ref=f1e254]:
            - generic [ref=f1e258]:
              - strong [ref=f1e259]: Campus 2
              - text: ": Tam Phuoc Ward, Dong Nai City"
          - listitem [ref=f1e260]:
            - generic [ref=f1e264]:
              - strong [ref=f1e265]: Campus 3
              - text: ": Hiep Phuoc Commune, Ho Chi Minh City"
        - separator [ref=f1e266]
        - paragraph [ref=f1e267]: © 2026 Ho Chi Minh City University of Natural Resources and Environment
```

# Test source

```ts
  57  |   });
  58  | 
  59  |   test('TC_02 [P1]: Kiểm tra chức năng Tìm kiếm bài viết ("Kho sách miễn phí" & "KH&CN")', async ({ page }) => {
  60  |     const keywords = ['Kho sách miễn phí', 'KH&CN'];
  61  | 
  62  |     for (const kw of keywords) {
  63  |       await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  64  |       const searchBtn = page.locator('a.site-actions__search, button[aria-label="Tìm kiếm"]').first();
  65  |       await expect(searchBtn).toBeVisible();
  66  |       await searchBtn.click();
  67  | 
  68  |       const searchInput = page.locator('#hcmunre-search-input, input.site-search__input').first();
  69  |       await expect(searchInput).toBeVisible();
  70  |       await searchInput.fill(kw);
  71  | 
  72  |       const submitBtn = page.locator('button.site-search__submit').first();
  73  |       await Promise.all([
  74  |         page.waitForLoadState('domcontentloaded'),
  75  |         submitBtn.click(),
  76  |       ]);
  77  | 
  78  |       const currentUrl = page.url();
  79  |       const bodyText = await page.locator('main').innerText();
  80  |       console.log(`[TC_02] Keyword="${kw}" | URL=${currentUrl} | Found text length=${bodyText.length}`);
  81  | 
  82  |       if (kw === 'Kho sách miễn phí') {
  83  |         await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_02_tim_kiem.png'), fullPage: false });
  84  |       }
  85  | 
  86  |       expect(currentUrl).toContain('s=');
  87  |       expect(bodyText.toLowerCase()).toContain(kw.toLowerCase());
  88  |     }
  89  |   });
  90  | 
  91  |   test('TC_03 [P1]: Kiểm tra mục "Tin tức – Thông báo" (bài viết đầu tiên) & nút "Xem tất cả (75)"', async ({ page }) => {
  92  |     const newsSection = page.locator('.wp-block-hcmunre-unit-news').first();
  93  |     await newsSection.scrollIntoViewIfNeeded();
  94  |     await expect(newsSection).toBeVisible();
  95  | 
  96  |     const firstArticle = newsSection.locator('a').first();
  97  |     const articleTitle = (await firstArticle.innerText()).replace(/\s+/g, ' ').trim();
  98  |     const articleHref = await firstArticle.getAttribute('href');
  99  |     console.log(`[TC_03] Bài viết đầu tiên: "${articleTitle}" -> ${articleHref}`);
  100 | 
  101 |     await Promise.all([
  102 |       page.waitForLoadState('domcontentloaded'),
  103 |       firstArticle.click(),
  104 |     ]);
  105 |     await expect(page.locator('main')).toBeVisible();
  106 |     const detailHeading = (await page.locator('main h1').first().innerText()).trim();
  107 |     console.log(`[TC_03] Tiêu đề trang chi tiết: "${detailHeading}"`);
  108 |     expect(detailHeading.length).toBeGreaterThan(5);
  109 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_03_bai_viet_chi_tiet.png'), fullPage: false });
  110 | 
  111 |     // Quay lại và click 'Xem tất cả'
  112 |     await page.goBack({ waitUntil: 'domcontentloaded' });
  113 |     const viewAllLink = page.locator('.wp-block-hcmunre-unit-news a', { hasText: /Xem tất cả/i }).first();
  114 |     await viewAllLink.scrollIntoViewIfNeeded();
  115 |     await expect(viewAllLink).toBeVisible();
  116 |     const viewAllText = (await viewAllLink.innerText()).trim();
  117 |     console.log(`[TC_03] Nút xem tất cả: "${viewAllText}"`);
  118 | 
  119 |     await Promise.all([
  120 |       page.waitForLoadState('domcontentloaded'),
  121 |       viewAllLink.click(),
  122 |     ]);
  123 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_03_xem_tat_ca.png'), fullPage: false });
  124 |     expect(page.url()).toContain('tin-don-vi/trung-tam-du-lieu-truyen-thong-va-thu-vien');
  125 |     const listText = await page.locator('main').innerText();
  126 |     expect(listText.length).toBeGreaterThan(100);
  127 |   });
  128 | 
  129 |   test('TC_04 [P2]: Kiểm tra chuyển đổi ngôn ngữ VI / EN & không vỡ layout', async ({ page }) => {
  130 |     const enLink = page.locator('a.site-actions__lang, header a:has-text("EN")').first();
  131 |     await expect(enLink).toBeVisible();
  132 |     const enHref = await enLink.getAttribute('href');
  133 |     console.log(`[TC_04] EN href = ${enHref}`);
  134 | 
  135 |     await Promise.all([
  136 |       page.waitForLoadState('domcontentloaded'),
  137 |       enLink.click(),
  138 |     ]);
  139 | 
  140 |     const currentUrl = page.url();
  141 |     const htmlLang = await page.locator('html').getAttribute('lang');
  142 |     const hasHorizontalOverflow = await page.evaluate(() => {
  143 |       return document.documentElement.scrollWidth > document.documentElement.clientWidth + 5;
  144 |     });
  145 |     const navText = (await page.locator('header').innerText()).replace(/\s+/g, ' ').trim();
  146 |     console.log(`[TC_04] URL=${currentUrl} | lang=${htmlLang} | overflow=${hasHorizontalOverflow} | header="${navText.slice(0, 120)}"`);
  147 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_04_chuyen_ngu_EN.png'), fullPage: false });
  148 | 
  149 |     expect(currentUrl).toContain('/en');
  150 |     expect(hasHorizontalOverflow, 'Giao diện tiếng Anh không được tràn ngang (vỡ layout)').toBe(false);
  151 |     // Kiểm tra xem có giữ nguyên trang Trung tâm bằng tiếng Anh hay bị chuyển hướng về trang chủ /en/
  152 |     const isUnitPageTranslated = /trung-tam|library|center|data/i.test(currentUrl);
  153 |     console.log(`[TC_04] Giữ đúng trang đơn vị sau khi đổi sang EN: ${isUnitPageTranslated}`);
  154 |     expect(
  155 |       isUnitPageTranslated,
  156 |       `Khi chọn EN tại trang Trung tâm, hệ thống chuyển hướng về trang chủ (${currentUrl}) thay vì bản tiếng Anh của trang Trung tâm`
> 157 |     ).toBe(true);
      |       ^ Error: Khi chọn EN tại trang Trung tâm, hệ thống chuyển hướng về trang chủ (https://hcmunre.edu.vn/en/) thay vì bản tiếng Anh của trang Trung tâm
  158 |   });
  159 | 
  160 |   test('TC_05 [P3]: Kiểm tra thông tin Liên hệ (A203, 236B Lê Văn Sỹ) & trạng thái mục đang xây dựng', async ({ page }) => {
  161 |     const mainText = await page.locator('main').innerText();
  162 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_05_lien_he_va_muc_xay_dung.png'), fullPage: true });
  163 | 
  164 |     // Kiểm tra thông tin liên hệ
  165 |     expect(mainText).toContain('A203');
  166 |     expect(mainText).toContain('236B Lê Văn Sỹ');
  167 | 
  168 |     // Ghi nhận trạng thái các mục đang xây dựng
  169 |     const hasIntroPlaceholder = /Giới thiệu[\s\S]{0,120}Nội dung đang được xây dựng/i.test(mainText);
  170 |     const hasFuncPlaceholder = /Chức năng – nhiệm vụ[\s\S]{0,120}Nội dung đang chờ đơn vị xác nhận/i.test(mainText);
  171 |     const hasLeaderPlaceholder = /Lãnh đạo đơn vị[\s\S]{0,120}Nội dung đang được xây dựng/i.test(mainText);
  172 | 
  173 |     console.log(`[TC_05] Giới thiệu đang xây dựng: ${hasIntroPlaceholder}`);
  174 |     console.log(`[TC_05] Chức năng - nhiệm vụ chờ xác nhận: ${hasFuncPlaceholder}`);
  175 |     console.log(`[TC_05] Lãnh đạo đơn vị đang xây dựng: ${hasLeaderPlaceholder}`);
  176 | 
  177 |     expect(hasIntroPlaceholder).toBe(true);
  178 |     expect(hasFuncPlaceholder).toBe(true);
  179 |     expect(hasLeaderPlaceholder).toBe(true);
  180 |   });
  181 | 
  182 |   test('TC_06 [P1 - Negative]: Kiểm tra tìm kiếm với từ khóa không tồn tại', async ({ page }) => {
  183 |     const searchBtn = page.locator('a.site-actions__search, button[aria-label="Tìm kiếm"]').first();
  184 |     await searchBtn.click();
  185 | 
  186 |     const searchInput = page.locator('#hcmunre-search-input, input.site-search__input').first();
  187 |     await searchInput.fill('xyz_khong_ton_tai_99999');
  188 | 
  189 |     const submitBtn = page.locator('button.site-search__submit').first();
  190 |     const [resp] = await Promise.all([
  191 |       page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
  192 |       submitBtn.click(),
  193 |     ]);
  194 | 
  195 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_06_tim_kiem_khong_ket_qua.png'), fullPage: false });
  196 |     const status = resp ? resp.status() : 200;
  197 |     const bodyText = await page.locator('main').innerText();
  198 |     console.log(`[TC_06] Status=${status} | Snippet="${bodyText.replace(/\s+/g, ' ').slice(0, 180)}"`);
  199 | 
  200 |     expect(status).toBeLessThan(500);
  201 |     expect(bodyText).toMatch(/chưa có nội dung phù hợp|không tìm thấy|không có kết quả|0 kết quả|rất tiếc/i);
  202 |   });
  203 | 
  204 |   test('TC_07 [P2]: Kiểm tra liên kết "Cổng thông tin sinh viên" & "Cổng thông tin đào tạo"', async ({ page, request }) => {
  205 |     const svLink = page.locator('a', { hasText: /Cổng thông tin sinh viên/i }).first();
  206 |     const dtLink = page.locator('a', { hasText: /Cổng thông tin đào tạo/i }).first();
  207 | 
  208 |     await expect(svLink).toHaveAttribute('target', '_blank');
  209 |     await expect(dtLink).toHaveAttribute('target', '_blank');
  210 | 
  211 |     const svHref = await svLink.getAttribute('href');
  212 |     const dtHref = await dtLink.getAttribute('href');
  213 |     console.log(`[TC_07] SV=${svHref} | DT=${dtHref}`);
  214 | 
  215 |     const svResp = await request.get(svHref, { ignoreHTTPSErrors: true, timeout: 20000 });
  216 |     const dtResp = await request.get(dtHref, { ignoreHTTPSErrors: true, timeout: 20000 });
  217 |     console.log(`[TC_07] Status SV=${svResp.status()} | Status DT=${dtResp.status()}`);
  218 | 
  219 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_07_cong_thong_tin.png'), fullPage: false });
  220 |     expect(svResp.status(), 'Cổng thông tin sinh viên phải hoạt động').toBeLessThan(400);
  221 |     expect(dtResp.status(), 'Cổng thông tin đào tạo phải hoạt động').toBeLessThan(400);
  222 |   });
  223 | 
  224 |   test('TC_08 [P2]: Kiểm tra thanh điều hướng chính & tiêu đề trang Trung tâm', async ({ page }) => {
  225 |     const h1 = page.locator('main h1').first();
  226 |     await expect(h1).toBeVisible();
  227 |     await expect(h1).toContainText('Trung tâm Dữ liệu, Truyền thông và Thư viện');
  228 | 
  229 |     const headerLinks = page.locator('header a');
  230 |     const count = await headerLinks.count();
  231 |     console.log(`[TC_08] Số liên kết trong Header: ${count}`);
  232 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_08_dieu_huong_header.png'), fullPage: false });
  233 | 
  234 |     expect(count).toBeGreaterThan(10);
  235 |     await expect(page.locator('header a', { hasText: 'Giới thiệu' }).first()).toBeAttached();
  236 |     await expect(page.locator('header a', { hasText: 'Đào tạo' }).first()).toBeAttached();
  237 |     await expect(page.locator('header a', { hasText: 'Sinh viên' }).first()).toBeAttached();
  238 |   });
  239 | 
  240 |   test('TC_09 [P3]: Kiểm tra khu vực "Đối tác – Nhà tài trợ" & hình ảnh không bị lỗi', async ({ page, request }) => {
  241 |     const partnerHeading = page.locator('h2', { hasText: /Đối tác – Nhà tài trợ/i }).first();
  242 |     await partnerHeading.scrollIntoViewIfNeeded();
  243 |     await expect(partnerHeading).toBeVisible();
  244 |     await page.waitForTimeout(2000);
  245 | 
  246 |     const viewAllPartners = page.locator('a', { hasText: /Xem tất cả đối tác/i }).first();
  247 |     await expect(viewAllPartners).toBeVisible();
  248 |     const href = await viewAllPartners.getAttribute('href');
  249 |     console.log(`[TC_09] Link đối tác: ${href}`);
  250 | 
  251 |     await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'TC_09_doi_tac.png'), fullPage: false });
  252 | 
  253 |     const brokenImages = await page.evaluate(() => {
  254 |       return Array.from(document.querySelectorAll('img'))
  255 |         .filter((img) => img.offsetParent !== null && (!img.complete || img.naturalWidth === 0))
  256 |         .map((img) => img.src);
  257 |     });
```