import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { innArticle } from './writings'

const films = [
  {
    number: '01',
    slug: 'mot-tam-hinh-thi-thuc',
    title: 'Một tấm hình thị thực',
    titleLines: ['Một tấm hình', 'thị thực'],
    englishTitle: 'A Visa Photo',
    details: 'In Development · Short · Drama',
    description: 'Một người phụ nữ nông thôn cùng hai đứa con đến thành phố để chụp lại ảnh visa. Cô cố gắng kiểm soát diện mạo của mình, trong khi thế giới xung quanh dần hé lộ sự mong manh của quyền lực và sự chắc chắn.',
    descriptionEn: 'A rural woman and her two children travel to the city to retake a visa photo, obsessively adjusting her appearance, while her world reveals how fragile control and certainty truly are.',
    image: '/Images/A visa photo/Avisaphoto.jpg',
    images: ['/Images/A visa photo/Avisaphoto.jpg', '/Images/A visa photo/Cover.png'],
    awards: 'Top 5 projects at Short Film Incubator – Objectifs and Momo Film Co. (Singapore)',
  },
  {
    number: '02',
    slug: 'diem-bao',
    title: 'Điềm Báo',
    englishTitle: 'Omen',
    details: '2025 · Short · Drama',
    description: 'Tin rằng những giấc mơ nhục dục về một người lạ bí ẩn đang mang lại bất hạnh cho con trai mình như lời thầy bói đã phán, một góa phụ tuyệt vọng bước vào cuộc chiến chống lại chính những khao khát của bản thân, chênh vênh trên ranh giới mong manh giữa mê tín, dục vọng và mặc cảm tội lỗi.',
    descriptionEn: 'Convinced that her erotic dreams about a mysterious stranger are bringing misfortune upon her son, as a fortune teller has foretold, a desperate widow wages a battle against her own desires, teetering on the fragile boundary between superstition, lust, and guilt.',
    image: '/Images/Omen/Omen4.png',
    images: ['/Images/Omen/Omen.png', '/Images/Omen/Omen2.png', '/Images/Omen/Omen3.png', '/Images/Omen/Omen4.png', '/Images/Omen/omen 4.png', '/Images/Omen/e0a4ac12-11f3-461b-a8d2-895016441945.png'],
    awards: 'In competition: 28th Short Shorts Film Festival & Asia (Japan); 20th Jogja-NETPAC Asian Film Festival (Jogjakarta, Indonesia); 16th Bengaluru International Film Festival (Bengaluru, India); 5th VITA ShortS Shanghai Film Festival (Shanghai, China)\nScreened at Cinema D’IDEA (Rome, Italy)',
  },
  {
    number: '03',
    slug: 'duong-cao-toc',
    title: 'Đường Cao Tốc',
    englishTitle: 'Highway – Happy Money',
    details: '2021 · Short · Drama',
    description: 'Sau nhiều tháng không được trả lương, một nhân viên tín dụng trẻ và thiếu kinh nghiệm buộc phải đánh một canh bạc đầy rủi ro để tìm kiếm khách hàng trong địa bàn do các băng nhóm cho vay nặng lãi kiểm soát.',
    descriptionEn: 'After months of going unpaid, a young and inexperienced loan officer is forced to take a risky gamble in search of clients within territory controlled by illegal lending gangs.',
    image: '/Images/Duong Cao Toc/DCT.png',
    images: ['/Images/Duong Cao Toc/DCT.png', '/Images/Duong Cao Toc/DCT2.png', '/Images/Duong Cao Toc/DCT3.png'],
    awards: 'Silver Kite Award for Best Narrative Short (Vietnam)\nShortlisted, Quinzaine des Réalisateurs (France)',
  },
  {
    number: '04',
    slug: 'muon',
    title: 'Muộn',
    englishTitle: 'Ephemera',
    details: '2017 · Short · Drama',
    description: 'Trong một buổi nhậu đêm muộn, một cô gái trẻ bất ngờ trở nên thân mật với một tay giang hồ nguy hiểm ngay trước mắt người bạn trai bất lực, đẩy cả ba vào một hành trình căng thẳng và khó lường suốt đêm đó.',
    descriptionEn: 'During a late-night drinking session, a young woman unexpectedly grows intimate with a dangerous gangster right before the eyes of her helpless boyfriend, setting the three of them on a tense and unpredictable course through the night.',
    image: '/Images/Ephemera/Ephemera.png',
    images: ['/Images/Ephemera/Ephemera.png', '/Images/Ephemera/Ephemera2.png', '/Images/Ephemera/Ephemera3.jpg'],
    awards: 'Golden Lotus Award for Best Short Film (Vietnam)\nOfficial Selection, 28th Singapore International Film Festival\nScreened at: International Documentary & Short Film Festival of Kerala; 7th Nabunturan Independent Film Exhibition (Philippines); SeaShorts International Film Festival (Malaysia); Stadtlichter International Film Festival (Germany); Vietnamese Showcase at Griffith Film School (Australia)',
  },
]

const stories = [
  {
    title: 'Nhà nghỉ ủ rũ',
    titleEn: 'The Listless Guesthouse',
    year: '2024',
    href: '/writing/nha-nghi-u-ru',
  },
]

const archive = [
  { image: '/Images/Archive/Images/A VISA PHOTO/Short Film Incubator 2026.jpg', project: 'A VISA PHOTO', type: 'image' },
  { image: '/Images/Archive/Images/A VISA PHOTO/Short Film Incubator 2026_1.JPG', project: 'A VISA PHOTO', type: 'image' },
  { image: '/Images/Archive/Images/A VISA PHOTO/We’re thrilled to introduce the five filmmakers selected for this year’s Objectifs x Momo Film C.jpg', project: 'A VISA PHOTO', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Bup Sen Vang 2017.jpeg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Bup Sen Vang 2017_2.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera Editing .jpeg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera sound mix.jpeg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera_bts_1.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera_bts_2.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera_bts_3.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/EPHEMERA/Ephemera_poster.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/Canh Dieu Vang 2020.jpg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT bts 2.jpeg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT bts 3.jpg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT bts 5.jpg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT bts 6.jpg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT bts.jpeg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT post.jpg', project: 'HIGHWAY HAPPY MONEY', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05677.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05689.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05690.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05756.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05772.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05778.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05783.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05789.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05791.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05792.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05799.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05802.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D7-@ASHRAFALKHAWARIZMI-RAP05808.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06389.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06400.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06405.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06426.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06432.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/JAFF20-D8-@ASHRAFALKHAWARIZMI-RAP06435.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/OMEN BISFF selection.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/OMEN bts.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 3.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 4.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 5.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 6.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 7.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 8.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts 9.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen SSFF selection.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Omen bts_2.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/SSFF 2026 Ceremony.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/SSFF 2026 press.JPG', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/SSFF 2026.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/SSFF 2026_2.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Vita short 2025.JPG', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Vita short 2025_2.JPG', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/Vita short 2025_3.JPEG', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/poster 2 DIEM BAO tiếng anh 2.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/poster tiếng việt 2.jpeg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/OMEN/OMEN_poster_laurels.jpg', project: 'OMEN', type: 'image' },
  { image: '/Images/Archive/Images/And Action Asia .jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/And Action Asia 2.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/And Action Asia 3.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/And Action Asia 4.jpg', project: 'EPHEMERA', type: 'image' },
  { image: '/Images/Archive/Images/Onset_culaocham.jpg', project: 'ON SET', type: 'image' },
  { image: '/Images/Archive/Images/School Gate.jpeg', project: 'SCHOOL GATE', type: 'image' },
  { image: '/Images/Archive/Video/Short film incubator 2026 interview.mp4', poster: '/Images/Archive/Video/Thumbnails/Short film incubator 2026 interview.mp4.jpg', project: 'A VISA PHOTO', type: 'video' },
  { image: '/Images/Archive/Video/Short Shorts Interview.mp4', poster: '/Images/Archive/Video/Thumbnails/Short Shorts Interview.mp4.png', project: 'OMEN', type: 'video' },
  { image: '/Images/Archive/Video/Vita short 2025 interview.MP4', poster: '/Images/Archive/Video/Thumbnails/Vita short 2025 interview.MP4.png', project: 'OMEN', type: 'video' },
]

const landingArchiveSlides = [
  '/Images/Archive/Images/OMEN/SSFF 2026 press.JPG',
  '/Images/Archive/Images/A VISA PHOTO/Short Film Incubator 2026.jpg',
  '/Images/Archive/Images/And Action Asia 2.jpg',
  '/Images/Archive/Images/EPHEMERA/Ephemera Editing .jpeg',
  '/Images/Archive/Images/HIGHWAY HAPPY MONEY/DCT post.jpg',
  '/Images/Archive/Images/OMEN/OMEN bts.jpeg',
  '/Images/Archive/Images/OMEN/Vita short 2025.JPG',
  '/Images/Archive/Video/Short film incubator 2026 interview.mp4',
].map((image) => archive.find((item) => item.image === image))
  .filter((item) => item)

const practiceImages = [
  '/Images/Practice/A karaoke.jpeg',
  '/Images/Practice/Breakfast in hotel.jpg',
  '/Images/Practice/Food court in Singapore.jpg',
  '/Images/Practice/Ghost house 1.jpg',
  '/Images/Practice/Ghost house 2.jpg',
  '/Images/Practice/Highway.jpg',
  '/Images/Practice/Kingdom of Distric 5.jpg',
  '/Images/Practice/Noon at Truong Chinh.jpg',
  '/Images/Practice/Pho in Nguyen Cu Trinh .jpg',
  '/Images/Practice/Two Soldiers Get Rest.jpg',
  '/Images/Practice/Vang lua 2.jpg',
  '/Images/Practice/Vang lua.jpg',
  '/Images/Practice/Vang lua 3.jpg',
  '/Images/Practice/Yen Ninh Morning.jpg',
]

function getImageFileName(image) {
  return image.slice(image.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '').trim()
}

function EnglishJump({ targetId }) {
  const scrollToEnglish = (event) => {
    const target = document.getElementById(targetId)
    const scrollContainer = event.currentTarget.closest('.intro-content, .film-description-bilingual, .film-detail-description')
    if (!target) return
    if (!scrollContainer) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' })
      return
    }

    const targetTop = target.getBoundingClientRect().top
      - scrollContainer.getBoundingClientRect().top
      + scrollContainer.scrollTop
    const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight
    scrollContainer.scrollTo({ top: Math.min(targetTop, maxScroll), behavior: 'instant' })
  }

  return (
    <button type="button" className="scroll-note" onClick={scrollToEnglish}>
      English below ↓
    </button>
  )
}

function EnglishVersionLabel() {
  return <span className="english-version-label">English version</span>
}

function Navigation({ activeSection = 'about', aboutPhase = 'top' }) {
  const { pathname } = useLocation()
  const [isFooterVisible, setIsFooterVisible] = useState(false)
  const isCover = (pathname === '/' && activeSection === 'about')
    || (pathname === '/about' && aboutPhase !== 'support')

  useEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer) {
      setIsFooterVisible(false)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsFooterVisible(entry.isIntersecting)
    })
    observer.observe(footer)

    return () => observer.disconnect()
  }, [pathname])

  return (
    <nav
      aria-label="Main navigation"
      className={isCover || isFooterVisible ? 'nav-on-cover' : 'nav-on-paper'}
    >
      <Link to="/" className="nav-home" aria-label="Trang chủ" title="Trang chủ">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3.5 10 8.5-7 8.5 7v10.5h-6v-7h-5v7h-6z" />
        </svg>
      </Link>
      <Link to="/about" className={activeSection === 'about' ? 'active' : ''}>About</Link>
      <Link to="/films/mot-tam-hinh-thi-thuc" className={activeSection === 'upcoming' ? 'active' : ''}>Upcoming</Link>
      <Link to="/#films" className={activeSection === 'films' ? 'active' : ''}>Films</Link>
      <Link to="/#stories" className={activeSection === 'stories' ? 'active' : ''}>Miscellaneous</Link>
      <Link to="/practice" className={activeSection === 'practice' ? 'active' : ''}>Practice</Link>
      <Link to="/archive" className={activeSection === 'archive' ? 'active' : ''}>Gallery</Link>
    </nav>
  )
}

function SiteHeader({ isDetailPage = false, isAboutPage = false, aboutPhase = 'top' }) {
  return (
    <header
      className={`hero ${isDetailPage ? 'hero-detail' : ''} ${isAboutPage ? `hero-about ${aboutPhase === 'scrolling' ? 'hero-about-blurred' : ''}` : ''}`}
      id="top"
    >
      <div className="hero-name">
        <Link to="/">hồ thanh thảo</Link>
        <em>filmmaker</em>
      </div>

      {!isDetailPage && (
        <div className="hero-quote">
          <p className="tagline">What is true,<br />echoes.</p>
          <small>STILL FROM ĐIỀM BÁO (OMEN), 2025</small>
        </div>
      )}
    </header>
  )
}

function FilmDetailPage() {
  const { filmSlug } = useParams()
  const film = films.find((item) => item.slug === filmSlug)

  if (!film) {
    return (
      <main className="page-shell">
        <section className="page-section">
          <h2>Không tìm thấy phim</h2>
          <Link to="/" className="back-link">← Quay lại</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page-shell">
      <section className="page-section film-detail-shell">
        <Link to="/" className="back-link">← Quay lại</Link>

        <div className="film-detail-hero">
          <FilmCrossfade film={film} className="film-detail-crossfade" />
        </div>

        <div className="film-detail">
          <div className="film-detail-copy">
            <span className="film-number">{film.number}</span>
            <h2>{film.title}</h2>
            <strong>{film.details}</strong>
            <div className="film-detail-description">
              <EnglishJump targetId={`${film.slug}-english`} />
              <p lang="vi">{film.description}</p>
              {film.descriptionEn ? <p id={`${film.slug}-english`} className="film-description-en" lang="en"><EnglishVersionLabel />{film.descriptionEn}</p> : null}
            </div>

            {film.awards ? (
              <div className="film-awards film-awards-detail">
                {film.awards.split('\n').map((award, index) => (
                  <span key={`${award}-${index}`}>{award}</span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  )
}

function ArchiveGallery({ items = archive, compact = false, onSelect }) {
  const [filter, setFilter] = useState('All')
  const [unavailableImages, setUnavailableImages] = useState(() => new Set())
  const filteredItems = items.filter((item) => (
    (filter === 'All' || item.type === filter.toLowerCase().replace(/s$/, ''))
    && !unavailableImages.has(item.poster || item.image)
  ))

  return (
    <>
      {!compact && (
        <div className="archive-filters" role="group" aria-label="Lọc Gallery">
          {['All', 'Images', 'Video'].map((option) => (
            <button
              type="button"
              key={option}
              className={filter === option ? 'active' : ''}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
      <div className={`archive-list ${compact ? 'archive-list-compact' : 'page-archive-list'}`}>
        {filteredItems.map((item) => (
          <button
            type="button"
            className={`archive-item ${compact ? 'archive-item-compact' : ''}`}
            key={item.image}
            onClick={() => onSelect?.(item, filteredItems)}
            aria-label={`Xem ${item.type === 'video' ? 'video' : 'ảnh'} ${item.project}`}
          >
            <span className="archive-thumb-wrap">
              <img
                className="archive-thumb"
                src={item.poster || item.image}
                alt=""
                onError={() => {
                  const image = item.poster || item.image
                  setUnavailableImages((previous) => new Set(previous).add(image))
                }}
              />
              {item.type === 'video' && (
                <span className="archive-play-indicator" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l10-6.5z" />
                  </svg>
                </span>
              )}
              <span className="archive-item-labels" aria-hidden="true">
                <span>{item.project}</span>
                {item.type === 'video' && <span>VIDEO</span>}
              </span>
            </span>
          </button>
        ))}
      </div>
    </>
  )
}

function IntroSection({ coverMode = false }) {
  return (
    <section id="about" className={`intro-section ${coverMode ? 'about-cover-content' : ''}`}>
      <div className="intro-media">
        <img
          src="/Images/MKE09956-3.jpg"
          alt="Hồ Thanh Thảo"
          className="intro-image"
        />
      </div>

      <div className="intro-content">
        <EnglishJump targetId="about-english" />
        <div className="bio-block">
          <p lang="vi">
            Sinh tại Hà Nội, Việt Nam, Hồ Thanh Thảo lấy cảm hứng làm phim từ đời sống thường nhật của con người miền Bắc Việt Nam. Cô quan tâm đến những cảm xúc và suy nghĩ thường không được nói thành lời — những hiện diện tinh tế nhưng dai dẳng trong cuộc sống hằng ngày. Các tác phẩm của cô thường khai thác những khoảnh khắc thỏa hiệp, nơi bản năng bị kìm nén và sự ngây thơ dần phai nhạt.
          </p>
          <p lang="vi">
            Thảo tốt nghiệp Học viện Ngân hàng nhưng bắt đầu tự học làm phim và tích lũy kinh nghiệm thực tế từ khi còn là sinh viên đại học. Sau khi tốt nghiệp, cô chuyển hướng sự nghiệp để theo đuổi làm phim độc lập. Trong suốt quá trình này, cô thường tự viết kịch bản, đồng thời chủ động tìm kiếm nguồn vốn và tập hợp ê-kíp để hiện thực hóa các dự án. Bên cạnh công việc đạo diễn, cô cũng đảm nhận nhiều vai trò khác nhau trong cả phim truyện và các dự án phim tài liệu thương mại.
          </p>
        </div>
        <div id="about-english" className="bio-block bio-block-en">
          <EnglishVersionLabel />
          <p lang="en">
            Born in Hanoi, Vietnam, Hồ Thanh Thảo draws inspiration for her films from the everyday lives of people in Northern Vietnam. She is interested in emotions and thoughts that often go unspoken — subtle yet persistent presences in daily life. Her work often explores moments of compromise, where instincts are suppressed and innocence gradually fades.
          </p>
          <p lang="en">
            Thảo graduated from the Banking Academy of Vietnam but began teaching herself filmmaking and gaining hands-on experience while still a university student. After graduation, she shifted her career path to pursue independent filmmaking. Throughout the process, she often writes her own scripts, while actively seeking funding and assembling crews to bring her projects to life. Alongside directing, she has also taken on various roles in both narrative films and commercial documentary projects.
          </p>
        </div>
      </div>
    </section>
  )
}

function SupportSection() {
  return (
    <section className="support" id="donate">
      <div className="support-intro">
        <h2>Can’t do this alone.</h2>
        <p>
          Ngân sách của tôi có hạn, nhưng bạn có thể cải thiện điều đó.
        </p>
        <EnglishVersionLabel />
        <p className="support-description-en" lang="en">
          I'm on a budget, but you can change that.
        </p>
      </div>

      <div className="support-details">
        <div className="payment support-donate">
          <strong>Donate</strong>
          <div className="support-donate-details">
            <img src="/Images/VCB.JPG" alt="QR Vietcombank" className="qr-image" />
            <div className="support-account">
              <p>HO THANH THAO</p>
              <p>0011004290779</p>
              <p>Vietcombank</p>
              <p>BFTVVNVX</p>
            </div>
          </div>
        </div>

        <div className="payment support-contact">
          <strong>Contact</strong>
          <a href="mailto:hothanhthao2106@gmail.com">hothanhthao2106@gmail.com</a>
        </div>
      </div>
    </section>
  )
}

function FilmCrossfade({ film, className = '' }) {
  const images = film.images?.length ? film.images : [film.image]
  const [activeIndex, setActiveIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState(0)

  useEffect(() => {
    if (images.length < 2) return
    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        setPreviousIndex(current)
        return (current + 1) % images.length
      })
    }, 4200)
    return () => window.clearInterval(timer)
  }, [images.length])

  return (
    <div className={`film-crossfade ${className}`}>
      {previousIndex !== activeIndex && (
        <img
          key={`film-out-${previousIndex}`}
          className="film-crossfade-image film-crossfade-outgoing"
          src={images[previousIndex]}
          alt=""
          aria-hidden="true"
        />
      )}
      <img
        key={`film-in-${activeIndex}`}
        className="film-crossfade-image film-crossfade-active"
        src={images[activeIndex]}
        alt={film.title}
      />
      {film.englishTitle ? <span className="film-image-caption">{film.englishTitle}</span> : null}
    </div>
  )
}

function CarouselControls({ label, onPrevious, onNext, moreTo }) {
  return (
    <div className="carousel-controls" aria-label={label}>
      <Link className="carousel-more" to={moreTo}>Xem thêm →</Link>
      <button type="button" onClick={onPrevious} aria-label="Ảnh trước">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <button type="button" onClick={onNext} aria-label="Ảnh tiếp theo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>
  )
}

function PracticeCrossfade({ images, slot, activeIndex, onOpen }) {
  const imageIndex = (activeIndex + slot) % images.length
  const image = images[imageIndex]
  return (
    <figure className="practice-card">
      <div className="practice-crossfade">
        <button
          type="button"
          className="practice-preview-image-button"
          onClick={() => onOpen?.({ image, project: 'PRACTICE', type: 'image' })}
          aria-label={`Xem ảnh ${getImageFileName(image)} lớn hơn`}
        >
          <img
            key={image}
            className="practice-crossfade-image practice-crossfade-active"
            src={image}
            alt={getImageFileName(image)}
          />
        </button>
      </div>
      <figcaption className="practice-image-name">{getImageFileName(image)}</figcaption>
    </figure>
  )
}

function PracticePreview({ images, onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(null)
  const changeImage = (direction) => {
    setActiveIndex((current) => (current + direction + images.length) % images.length)
  }

  return (
    <>
      <div
        className="practice-grid"
        onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return
          const delta = event.changedTouches[0].clientX - touchStartX.current
          if (Math.abs(delta) > 40) changeImage(delta < 0 ? 1 : -1)
          touchStartX.current = null
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            changeImage(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        tabIndex={0}
        aria-label="Practice image preview. Use arrow keys or swipe to browse."
      >
        {[0, 1, 2, 3].map((slot) => (
          <PracticeCrossfade key={slot} images={images} slot={slot} activeIndex={activeIndex} onOpen={onOpen} />
        ))}
      </div>
      <CarouselControls
        label="Practice image controls"
        onPrevious={() => changeImage(-1)}
        onNext={() => changeImage(1)}
        moreTo="/practice"
      />
    </>
  )
}

function ArchiveCarousel({ images, onOpen }) {
  const trackRef = useRef(null)

  const scroll = (direction) => {
    const track = trackRef.current
    if (!track) return
    const maxLeft = track.scrollWidth - track.clientWidth
    const atStart = track.scrollLeft <= 2
    const atEnd = track.scrollLeft >= maxLeft - 2
    const nextLeft = direction > 0
      ? (atEnd ? 0 : Math.min(track.scrollLeft + track.clientWidth, maxLeft))
      : (atStart ? maxLeft : Math.max(track.scrollLeft - track.clientWidth, 0))
    track.scrollTo({ left: nextLeft, behavior: 'smooth' })
  }

  return (
    <>
      <div className="landing-archive-carousel" ref={trackRef}>
        {images.map((item, index) => (
          <button
            type="button"
            className="landing-archive-item"
            key={`${item.image}-${index}`}
            onClick={() => onOpen(item)}
            aria-label={`Xem ${item.type === 'video' ? 'video' : 'ảnh'} ${item.project} lớn hơn`}
          >
            <span className="archive-thumb-wrap">
              <img src={item.poster || item.image} alt="" />
              {item.type === 'video' && (
                <span className="archive-play-indicator" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5.5v13l10-6.5z" />
                  </svg>
                </span>
              )}
              <span className="archive-item-labels" aria-hidden="true">
                <span>{item.project}</span>
                {item.type === 'video' && <span>VIDEO</span>}
              </span>
            </span>
          </button>
        ))}
      </div>
      <CarouselControls
        label="Gallery image controls"
        onPrevious={() => scroll(-1)}
        onNext={() => scroll(1)}
        moreTo="/archive"
      />
    </>
  )
}

function HomePage({ onOpenArchiveImage }) {

  return (
    <>
      <main>
        <section className="films" id="films" aria-label="Filmography">
          <h2 className="landing-section-title">Upcoming</h2>
          {films.map((film, index) => (
            <article className={`film-row ${index === 0 ? 'film-featured' : ''}`} key={film.number}>
              <div className="film-copy">
                <span className="film-number">{film.number}</span>
                <h2>
                  <Link to={`/films/${film.slug}`} aria-label={film.title}>
                    {film.titleLines
                      ? film.titleLines.map((line) => <span className="film-title-line" key={line}>{line}</span>)
                      : film.title}
                  </Link>
                </h2>
                <strong>{film.details}</strong>
                <div className="film-description-bilingual">
                  <EnglishJump targetId={`${film.slug}-english`} />
                  <p lang="vi">{film.description}</p>
                  {film.descriptionEn ? <p id={`${film.slug}-english`} className="film-description-en" lang="en"><EnglishVersionLabel />{film.descriptionEn}</p> : null}
                </div>
              </div>

              <Link to={`/films/${film.slug}`} className="film-image-link">
                <FilmCrossfade
                  film={film}
                  className={film.title === 'Đường Cao Tốc' ? 'film-image-no-frame' : ''}
                />
              </Link>

              <p className="film-awards">
                {film.awards.split('\n').map((award, index) => (
                  <span key={`${award}-${index}`}>{award}</span>
                ))}
              </p>
            </article>
          ))}
        </section>

        <section className="three-columns">
          <div id="stories">
            <h2>Miscellaneous</h2>
            {stories.map((story) => (
              <Link className="text-link" to={story.href} key={story.title}>
                <span className="story-title-bilingual">
                  <span>{story.title}</span>
                  <span lang="en">{story.titleEn}</span>
                </span>
                <small>{story.year}</small>
              </Link>
            ))}
          </div>

          <div id="practice">
            <h2><Link to="/practice">Practice</Link></h2>
            <PracticePreview images={practiceImages} onOpen={onOpenArchiveImage} />
          </div>

          <div id="archive">
            <h2><Link to="/archive">Gallery</Link></h2>
            <ArchiveCarousel images={landingArchiveSlides} onOpen={onOpenArchiveImage} />
          </div>
        </section>

      </main>
    </>
  )
}

function AboutPage({ coverMode }) {
  return (
    <main className="about-page">
      <IntroSection coverMode={coverMode} />
    </main>
  )
}

function FilmsPage() {
  return (
    <main className="page-shell">
      <section className="page-section">
        <h2>Phim</h2>
        <div className="page-list">
          {films.map((film) => (
            <article className="page-card film-page-card" key={film.number}>
              <FilmCrossfade film={film} className="page-card-crossfade" />
              <div>
                <span className="film-number">{film.number}</span>
                <h3>{film.title}</h3>
                <strong>{film.details}</strong>
                <div className="film-description-bilingual">
                  <EnglishJump targetId={`${film.slug}-english`} />
                  <p lang="vi">{film.description}</p>
                  {film.descriptionEn ? <p id={`${film.slug}-english`} className="film-description-en" lang="en"><EnglishVersionLabel />{film.descriptionEn}</p> : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function StoriesPage() {
  return (
    <main className="page-shell">
      <section className="page-section">
        <h2>Miscellaneous</h2>
        <div className="story-list page-story-list">
          {stories.map((story) => (
            <Link className="text-link story-page-item" to={story.href} key={story.title}>
              <span className="story-title-bilingual">
                <span>{story.title}</span>
                <span lang="en">{story.titleEn}</span>
              </span>
              <small>{story.year}</small>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function WritingPage() {
  return (
    <main className="page-shell writing-page-shell">
      <article className="writing-article">
        <Link className="back-link writing-back-link" to="/#stories">← Miscellaneous</Link>
        <p className="writing-year" lang="vi">{innArticle.date} · TẢN VĂN</p>
        <div className="writing-title">
          <h1>{innArticle.title}</h1>
          <h2 lang="en">{innArticle.titleEn}</h2>
        </div>
        <EnglishJump targetId="inn-article-english" />
        <div className="writing-article-body" lang="vi">
          {innArticle.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div id="inn-article-english" className="writing-article-body writing-article-body-en" lang="en">
          <EnglishVersionLabel />
          <p className="writing-year">{innArticle.dateEn} · ESSAY</p>
          {innArticle.paragraphsEn.map((paragraph, index) => (
            <p key={index}>
              {index === innArticle.paragraphsEn.length - 1 ? (
                <>
                  As they got ready to leave, the TV switched to a music program, opening with the familiar bolero <em>Lệ đá</em> (<em>Stone Tears</em>); she liked the male singer’s falsetto timbre. He hated it—what on earth did that song have to do with the two of them? Women were contradictory from start to finish. She left the door open so the music could still be heard from the doorway out to the reception desk. The singing drifted down the corridor, floating through the cracks of the listless guesthouse. Climbing onto a sun-baked bicycle saddle that felt like it was sizzling, she hummed the lyrics under her breath. Even riding along the road, squinting hard against the glare, she still felt the melody rising within her.
                </>
              ) : paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  )
}

function PracticePage({ onOpenPracticeImage }) {
  const practiceItems = practiceImages.map((image) => ({ image, project: 'PRACTICE', type: 'image' }))

  return (
    <main className="page-shell media-page-shell">
      <section className="page-section">
        <h2>Practice</h2>
        <div className="practice-grid page-practice-grid">
          {practiceItems.map((item) => (
            <figure className="practice-card" key={item.image}>
              <button
                type="button"
                className="practice-page-image-button"
                onClick={() => onOpenPracticeImage(item, practiceItems)}
                aria-label={`Xem ảnh ${getImageFileName(item.image)} lớn hơn`}
              >
                <img src={item.image} alt={getImageFileName(item.image)} />
              </button>
              <figcaption className="practice-image-name">{getImageFileName(item.image)}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  )
}

function ArchivePage({ onOpenArchiveImage }) {
  return (
    <main className="page-shell media-page-shell">
      <section className="page-section">
        <h2>Gallery</h2>
        <ArchiveGallery items={archive} onSelect={onOpenArchiveImage} />
      </section>
    </main>
  )
}

function SupportPage() {
  return (
    <main className="page-shell">
      <section className="page-section support-page">
        <h2>Đồng hành cùng dự án</h2>
        <div className="support-grid-page">
          <div className="payment payment-qr">
            <img src="/Images/VCB.JPG" alt="QR Vietcombank" className="qr-image" />
          </div>

          <div className="payment">
            <strong>Chuyển khoản trong nước</strong>
            <p>Chủ tài khoản: HO THANH THAO</p>
            <p>Số tài khoản: 0011004290779</p>
            <p>Ngân hàng: Vietcombank</p>
            <p>SWIFT: BFTVVNVX</p>
          </div>

          <div className="payment">
            <strong>Hỗ trợ khác</strong>
            <p>Liên hệ để trao đổi phương thức hỗ trợ phù hợp.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  const location = useLocation()
  const [selectedArchiveImage, setSelectedArchiveImage] = useState(null)
  const [lightboxItems, setLightboxItems] = useState(null)
  const [videoMuted, setVideoMuted] = useState(false)
  const videoRef = useRef(null)
  const [activeSection, setActiveSection] = useState('about')
  const [aboutPhase, setAboutPhase] = useState('top')
  const isDetailPage = location.pathname.startsWith('/films/') || ['/stories', '/practice', '/archive', '/writing/nha-nghi-u-ru'].includes(location.pathname)

  const openArchiveImage = (item, items = null) => {
    setSelectedArchiveImage(item)
    setLightboxItems(items)
  }
  const closeArchiveImage = () => {
    setSelectedArchiveImage(null)
    setLightboxItems(null)
  }
  const changeLightboxImage = (direction) => {
    if (!selectedArchiveImage || !lightboxItems?.length) return
    const currentIndex = lightboxItems.findIndex((item) => item.image === selectedArchiveImage.image)
    if (currentIndex < 0) return
    const nextIndex = (currentIndex + direction + lightboxItems.length) % lightboxItems.length
    setSelectedArchiveImage(lightboxItems[nextIndex])
  }

  useEffect(() => {
    if (location.hash) return
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  useEffect(() => {
    setVideoMuted(false)
  }, [selectedArchiveImage?.image])

  useEffect(() => {
    if (!selectedArchiveImage) return

    const handleLightboxKeys = (event) => {
      if (event.key === 'Escape') closeArchiveImage()
      if (event.key === 'ArrowLeft') changeLightboxImage(-1)
      if (event.key === 'ArrowRight') changeLightboxImage(1)
    }

    window.addEventListener('keydown', handleLightboxKeys)
    return () => window.removeEventListener('keydown', handleLightboxKeys)
  }, [selectedArchiveImage, lightboxItems])

  useEffect(() => {
    if (location.pathname !== '/about') {
      setAboutPhase('top')
      return
    }

    const updateAboutPhase = () => {
      const support = document.getElementById('donate')
      if (support && support.getBoundingClientRect().top > 320) {
        setAboutPhase('scrolling')
      } else {
        setAboutPhase('support')
      }
    }

    const timer = window.setTimeout(updateAboutPhase, 350)
    window.addEventListener('scroll', updateAboutPhase, { passive: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', updateAboutPhase)
    }
  }, [location.pathname])

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const sectionId = location.hash.slice(1)
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveSection('about')
      return
    }
    if (location.pathname === '/practice') {
      setActiveSection('practice')
      return
    }
    if (location.pathname === '/archive') {
      setActiveSection('archive')
      return
    }
    if (location.pathname === '/stories' || location.pathname.startsWith('/writing/')) {
      setActiveSection('stories')
      return
    }
    if (location.pathname.startsWith('/films/')) {
      setActiveSection(location.pathname === '/films/mot-tam-hinh-thi-thuc' ? 'upcoming' : 'films')
      return
    }
    if (location.pathname !== '/') return

    const sectionIds = ['films', 'stories', 'practice', 'archive']
    const updateActiveSection = () => {
      let current = 'about'
      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= 180) {
          current = sectionId
        }
      }
      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    return () => window.removeEventListener('scroll', updateActiveSection)
  }, [location.pathname])

  return (
    <>
      <SiteHeader
        isDetailPage={isDetailPage}
        isAboutPage={location.pathname === '/about'}
        aboutPhase={aboutPhase}
      />
      <Navigation activeSection={activeSection} aboutPhase={aboutPhase} />
      <Routes>
        <Route path="/" element={<HomePage onOpenArchiveImage={openArchiveImage} />} />
        <Route path="/about" element={<AboutPage coverMode={aboutPhase !== 'support'} />} />
        <Route path="/films/:filmSlug" element={<FilmDetailPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/writing/nha-nghi-u-ru" element={<WritingPage />} />
        <Route path="/practice" element={<PracticePage onOpenPracticeImage={openArchiveImage} />} />
        <Route path="/archive" element={<ArchivePage onOpenArchiveImage={openArchiveImage} />} />
        <Route path="/support" element={<SupportPage />} />
      </Routes>

      {location.pathname !== '/support' && (
        <div className="site-footer">
          <SupportSection />
          <footer className="site-footer-bottom">
            <span>© 2026 Hồ Thanh Thảo</span>
            <a
              className="footer-instagram"
              href="https://www.instagram.com/thaoho2106/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </footer>
        </div>
      )}

      {selectedArchiveImage && (
        <div className="archive-lightbox" onClick={closeArchiveImage} role="dialog" aria-modal="true" aria-label={`${selectedArchiveImage.project} ${selectedArchiveImage.type}`}>
          <div className="archive-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="archive-lightbox-close"
              onClick={closeArchiveImage}
              aria-label="Đóng Gallery"
            >
              ×
            </button>
            {lightboxItems?.length > 1 && (
              <>
                <button
                  type="button"
                  className="archive-lightbox-nav archive-lightbox-previous"
                  onClick={() => changeLightboxImage(-1)}
                  aria-label="Ảnh trước"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                </button>
                <button
                  type="button"
                  className="archive-lightbox-nav archive-lightbox-next"
                  onClick={() => changeLightboxImage(1)}
                  aria-label="Ảnh tiếp theo"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                </button>
              </>
            )}
            {selectedArchiveImage.type === 'video' ? (
              <>
                <button
                  type="button"
                  className="archive-lightbox-audio"
                  onClick={() => {
                    if (!videoRef.current) return
                    videoRef.current.muted = !videoRef.current.muted
                    setVideoMuted(videoRef.current.muted)
                  }}
                  aria-label={videoMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                  title={videoMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                    {videoMuted ? (
                      <path d="m16 9 5 6m0-6-5 6" />
                    ) : (
                      <>
                        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                        <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                      </>
                    )}
                  </svg>
                </button>
                <video
                  key={selectedArchiveImage.image}
                  ref={videoRef}
                  autoPlay
                  controls
                  playsInline
                  preload="metadata"
                  poster={selectedArchiveImage.poster}
                  onVolumeChange={() => setVideoMuted(videoRef.current?.muted ?? false)}
                >
                <source src={selectedArchiveImage.image} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ phát video.
                </video>
              </>
            ) : (
              <img src={selectedArchiveImage.image} alt={selectedArchiveImage.project} />
            )}
          </div>
        </div>
      )}

    </>
  )
}

export default App