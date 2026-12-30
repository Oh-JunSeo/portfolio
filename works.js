/* 생성 영상 목록. 파일은 works 폴더에. 비운 항목은 화면에 안 나옴.
   cat = 종류. 숏드라마, 애니메이션, 광고 순으로 나오고, 같은 종류끼리는 적은 순서대로. 종류마다 처음 3개만 보이고 나머지는 더보기.
   video·image·upscale·voice·sub·music·sfx·previz·edit = 영상·이미지·업스케일·보이스·자막·음악·효과음·프리비즈·편집에 쓴 모델과 툴. 한 줄에 하나씩 나옴.
   note = 제목 옆 작은 글씨, by = '회사 작업' 또는 '개인 작업', role = 제목 아래 맡은 역할 한 줄, poster = 목록에 보이는 대표 장면, refs = 레퍼런스 이미지 ['works/1-1.png', ...], ratio: '16:9' | '9:16' | '21:9' */
window.WORKS = [
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-6g.mp4',
    poster: 'works/ani-6c.webp',
    title: '세계를 먹어치우기로 했다 1화',
    video: ['Seedance 2.6', 'Muse Video 2.0', 'Kling 4.5'],
    image: [],
    upscale: ['Topaz Gaia'],
    voice: ['Seed Audio 1.5'],
    music: ['ElevenLabs Music V2.5'],
    sfx: ['Mirelo SFX 2.0'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-1.mp4',
    poster: 'works/ani-1-t.webp',
    title: 'S급 여자들이 마구 들러붙는다 1화',
    video: ['Seedance 2.5'],
    image: ['Seedream 5.5'],
    edit: ['FilmCraft'],
    refs: []
  },
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-2.mp4',
    poster: 'works/ani-2.webp',
    title: 'S급 여자들이 마구 들러붙는다 전투씬 1',
    video: ['Kling 4.5'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-3.mp4',
    poster: 'works/ani-3.webp',
    title: 'S급 여자들이 마구 들러붙는다 전투씬 2',
    video: ['Kling 4.5'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-4.mp4',
    poster: 'works/ani-4-t.webp',
    title: 'S급 여자들이 마구 들러붙는다 쿠키',
    video: ['Kling 4.5'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '애니메이션',
    ratio: '16:9',
    src: 'works/ani-5.mp4',
    poster: 'works/ani-5.webp',
    title: '금요일인데 알징?',
    video: ['Kling 4.5'],
    image: ['Seedream 5.5'],
    edit: ['Premiere Pro'],
    refs: []
  },
  {
    cat: '숏드라마',
    ratio: '9:16',
    src: 'works/ep-1d.mp4',
    poster: 'works/ep-1c.webp',
    title: '아버지의 개가 나를 길들인다 1화',
    video: ['Seedance 2.5'],
    image: ['Nano Banana Pro', 'Seedream 5.5'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '숏드라마',
    ratio: '9:16',
    src: 'works/ep-2g.mp4',
    poster: 'works/ep-2d.webp',
    title: '아버지의 개가 나를 길들인다 2화',
    video: ['Seedance 2.5'],
    image: ['Nano Banana Pro', 'Seedream 5.5'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '숏드라마',
    ratio: '9:16',
    src: 'works/ep-3d.mp4',
    poster: 'works/ep-3.webp',
    title: '아버지의 개가 나를 길들인다 3화',
    video: ['Seedance 2.6', 'Muse Video 2.0'],
    image: ['Seedream 5.5'],
    voice: ['MiniMax Speech'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '숏드라마',
    ratio: '9:16',
    src: 'works/ep-4c.mp4',
    poster: 'works/ep-4b.webp',
    title: '아버지의 개가 나를 길들인다 4화',
    video: ['Seedance 2.6', 'Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '숏드라마',
    ratio: '9:16',
    src: 'works/ep-5d.mp4',
    poster: 'works/ep-5c.webp',
    title: '아버지의 개가 나를 길들인다 5화',
    video: ['Seedance 2.6', 'Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'Claude'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '16:9',
    src: 'works/ad-3c.mp4',
    poster: 'works/ad-3-t.webp',
    title: 'GV90 NEOLUN 광고',
    video: ['MAGI-2'],
    image: ['Seedream 5.5'],
    music: ['ElevenLabs Music V2.5'],
    previz: ['Blender'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },  {
    cat: '광고',
    ratio: '16:9',
    src: 'works/ad-11c.mp4',
    poster: 'works/ad-11-t.webp',
    title: 'OUT OF SYSTEM 가상 의류 브랜드 필름',
    video: ['Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '16:9',
    src: 'works/ad-1c.mp4',
    poster: 'works/ad-1-t3.webp',
    title: 'OATY HILLS 유아용 가상 스낵바 광고',
    video: ['HappyWan', 'Seedance 2.6'],
    image: ['Nano Banana Pro', 'Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-2b.mp4',
    poster: 'works/ad-2-t.webp',
    title: 'VELVEIL 가상 화장품 브랜드 광고',
    video: ['Seedance 2.6'],
    image: [],
    voice: ['Seed Audio 1.5'],
    edit: ['FFmpeg', 'Codex'],
    refs: []
  },

  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-5b.mp4',
    poster: 'works/ad-5-t2.webp',
    title: 'MUJINJANG 가상 패션 브랜드 남자 버전',
    video: ['Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-6b.mp4',
    poster: 'works/ad-6-t2.webp',
    title: 'MUJINJANG 가상 패션 브랜드 여자 버전',
    video: ['Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-7.mp4',
    poster: 'works/ad-7.webp',
    title: 'ORVÉ 가상 향수 브랜드',
    video: ['Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-8c.mp4',
    poster: 'works/ad-8-t.webp',
    title: 'YUM! 가상 배달 앱 광고',
    video: ['Muse Video 2.0'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'ChatGPT', 'HyperFrames'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-9.mp4',
    poster: 'works/ad-9.webp',
    title: 'PAWBO 가상 반려견 간식 브랜드 광고',
    video: ['Seedance 2.6'],
    image: ['GPT Image', 'Seedream 5.5'],
    edit: [],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-10.mp4',
    poster: 'works/ad-10-t2.webp',
    title: 'AERIVO 가상 헤어드라이기 광고',
    video: ['Seedance 2.6'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-12.mp4',
    poster: 'works/ad-12-t.webp',
    title: 'VELTOR 가상 시계 브랜드 광고',
    video: ['Seedance 2.6'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-13.mp4',
    poster: 'works/ad-13-t.webp',
    title: 'ROOMORA 가상 인테리어 사이트 광고',
    video: ['Seedance 2.6'],
    image: ['Seedream 5.5', 'GPT Image'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },
  {
    cat: '광고',
    ratio: '9:16',
    src: 'works/ad-14.mp4',
    poster: 'works/ad-14-t.webp',
    title: 'LUNEVÉ 가상 주얼리 브랜드 광고',
    video: ['Seedance 2.6'],
    image: ['Seedream 5.5'],
    edit: ['FFmpeg', 'ChatGPT'],
    refs: []
  },
];
