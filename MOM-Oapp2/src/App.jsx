import { useState, useEffect, useRef } from "react";
import "./App.css";

/* ===========================
   공통: 인기 게시물(메인 게시판)
   =========================== */

const boardPosts = [
  {
    id: 1,
    category: "Q&A",
    avatar: "🌸",
    nickname: "민지맘",
    tag: "# ADHD",
    title: "아침마다 등원 전 대폭발.. 정상인가요?",
    body:
      "요즘 아침마다 양치하기 싫다, 옷 입기 싫다, 장난감 찾기 등으로 매일 30분씩 전쟁이에요.\n" +
      "제가 너무 지치는 것 같은데, 어떻게 루틴을 잡아야 할까요?",
    views: 1111,
    likes: 1111,
    scraps: 13,
  },
  {
    id: 2,
    category: "Q&A",
    avatar: "🌸",
    nickname: "콩이맘",
    tag: "# ASD",
    title: "자폐 스펙트럼 아이, 또래 모임에 자꾸 안 가려 해요",
    body:
      "낯선 환경에 가면 멍하니 있거나 소리를 지르는 경우가 많아서, 요즘은 아예 또래 모임에 가기 싫다고 해요.\n" +
      "그래도 사회성이 중요하다고 들어서 계속 시도는 해보고 싶은데, 어떻게 도와주면 좋을까요?",
    views: 842,
    likes: 356,
    scraps: 21,
  },
];

/* 인기 게시물용 댓글 더미 */
const initialComments = {
  1: [
    {
      id: 1,
      nickname: "명지맘",
      avatar: "🍑",
      text: "우리 집도 똑같아요 ㅠㅠ 루틴 그림카드로 한 단계씩 보여주니까 조금 나아졌어요.",
    },
    {
      id: 2,
      nickname: "지환아빠",
      avatar: "🧑‍🍼",
      text: "저희는 전날 밤에 다음날 할 일 간단히 이야기하고, 선택할 수 있는 옷 두 벌만 걸어두니까 훨씬 덜 싸워요.",
    },
    {
      id: 3,
      nickname: "하람맘",
      avatar: "🌼",
      text: "‘5분 타이머’ 써봤나요? 타이머 울릴 때까지만 놀고, 울리면 바로 양치하자고 약속하니까 조금씩 따라오더라고요.",
    },
    {
      id: 4,
      nickname: "루다맘",
      avatar: "🐻",
      text: "등원 직전에 새로운 요구가 계속 나와서 힘들었는데, 아침 루틴을 그림으로 벽에 붙여놓고 체크하면서 가니까 덜 힘들었어요.",
    },
    {
      id: 5,
      nickname: "지환아빠",
      avatar: "🧑‍🍼",
      text: "무조건 빨리 움직이게 하기보다, 하루에 한 번은 아이 의견을 들어주는 ‘선택권 시간’을 넣어주니 저항이 좀 줄었어요.",
    },
  ],
  2: [
    {
      id: 1,
      nickname: "코코맘",
      avatar: "🍀",
      text: "처음엔 10분만 있다가 집으로 돌아오는 식으로 시간을 조금씩 늘려봤어요. 아이가 익숙해지니까 스스로 더 있고 싶다고 하더라고요.",
    },
    {
      id: 2,
      nickname: "지환아빠",
      avatar: "🧑‍🍼",
      text: "사람 적은 시간대를 일부러 골라서 가봤어요. 아이가 불편해하는 자극을 줄여주니까 모임 자체에 대한 거부감이 조금씩 줄었어요.",
    },
    {
      id: 3,
      nickname: "별이맘",
      avatar: "⭐",
      text: "아이랑 미리 ‘오늘은 어디 가서 누구를 만날지’ 사진으로 보여주고 연습하니, 예측 가능해져서 덜 불안해하는 것 같았어요.",
    },
  ],
};

/* ===========================
   Q&A 기본 글들
   =========================== */

const qnaInitialPosts = [
  {
    id: 1,
    authorName: "지환아빠",
    authorTag: "# 감각처리장애",
    title: "감각 자극에 너무 민감해서 외출이 힘들어요",
    body:
      "큰 소리나 밝은 조명만 있어도 불안해하고 갑자기 울려버려요.\n" +
      "이어플러그와 모자를 써봤지만 크게 달라지지 않네요. 외출을 편하게 만드는 팁이 있을까요?",
  },
  {
    id: 2,
    authorName: "명지맘",
    authorTag: "# 자폐증",
    title: "자폐 스펙트럼 아이와 소통을 더 잘하고 싶어요",
    body:
      "아이가 감정 표현을 잘 못해서 무슨 생각을 하는지 알기가 어려워요.\n" +
      "그림카드나 시각자료를 써보려고 하는데 실제로 효과가 있었던 방법이 있을까요?",
  },
  {
    id: 3,
    authorName: "민지맘",
    authorTag: "# ADHD",
    title: "아침마다 등원 전 대폭발.. 정상인가요?",
    body:
      "요즘 아침마다 양치하기 싫다, 옷 입기 싫다, 장난감 찾기 등으로 매일 30분씩 전쟁이에요.\n" +
      "제가 너무 지치는 것 같은데, 어떻게 루틴을 잡아야 할까요?",
  },
  {
    id: 4,
    authorName: "라라맘",
    authorTag: "# 언어발달장애",
    title: "말이 또래보다 느린 것 같아요",
    body:
      "3살인데 단어 위주로만 말하고 문장 구사가 거의 없어요.\n" +
      "언어치료를 바로 시작하는 게 좋을까요?",
  },
  {
    id: 5,
    authorName: "하린맘",
    authorTag: "# 학습장애",
    title: "글자를 계속 거꾸로 읽어요",
    body:
      "초1인데 b/d, p/q를 계속 헷갈려 해요.\n" +
      "그냥 지켜봐도 되는 건지, 검사를 받아야 할지 고민이에요.",
  },
  {
    id: 6,
    authorName: "도윤맘",
    authorTag: "# 자폐증",
    title: "시선 맞추기가 너무 어려워요",
    body:
      "이름을 불러도 잘 쳐다보지 않고, 장난감에만 몰두해 있어요.\n" +
      "어떻게 소통을 시작해보면 좋을까요?",
  },
  {
    id: 7,
    authorName: "준서맘",
    authorTag: "# ADHD",
    title: "집중 시간이 너무 짧아요",
    body:
      "과제나 놀이를 할 때 5분 이상 집중하는 것이 힘들어요.\n" +
      "집에서 도와줄 수 있는 방법이 있을까요?",
  },
  {
    id: 8,
    authorName: "채윤맘",
    authorTag: "# 감각처리장애",
    title: "옷 태그, 양말에 예민해요",
    body:
      "옷에 태그가 닿기만 해도 울고, 양말 이음새도 못 견뎌해요.\n" +
      "매번 다 잘라주고 있는데 괜찮은 걸까요?",
  },
  {
    id: 9,
    authorName: "유진맘",
    authorTag: "# 기타",
    title: "아이의 동생 계획, 언제가 좋을까요?",
    body:
      "첫째 아이가 발달지연 진단을 받은 상태인데, 둘째 계획을 어떻게 세우면 좋을지 고민이에요.",
  },
  {
    id: 10,
    authorName: "시온맘",
    authorTag: "# 언어발달장애",
    title: "발음이 너무 부정확해요",
    body:
      "주변 친구들이 잘 못 알아들어서 아이가 위축되는 것 같아요.\n" +
      "어떤 식으로 도와줘야 할까요?",
  },
  {
    id: 11,
    authorName: "하람맘",
    authorTag: "# 자폐증",
    title: "새로운 장소에 가기만 하면 울어요",
    body:
      "마트, 병원, 카페 등 새로운 곳에 가면 항상 울고 소리를 질러요.\n" +
      "환경 적응을 도와줄 방법이 있을까요?",
  },
  {
    id: 12,
    authorName: "아람맘",
    authorTag: "# 학습장애",
    title: "숫자 개념을 거의 못 잡고 있어요",
    body:
      "1~10까지는 말은 하는데, 실제 양과 연결이 잘 안 돼요.\n" +
      "놀이로 도와줄 수 있는 방법 있을까요?",
  },
];

/* ===========================
   강연 / 명상 데이터
   =========================== */

const lectureSections = [
  {
    title: "TED 강연",
    items: [
      {
        id: "ted1",
        title: "TED_ Not all parents are good",
        thumb: "/thumbnails/thumb_recommend1.png",
        url: "https://youtu.be/deyHwDkG7oc?si=Yl1zEeezLJXoJlqj",
      },
      {
        id: "ted2",
        title: "TED_ How to make stress...",
        thumb: "/thumbnails/thumb_recommend2.png",
        url: "https://youtu.be/RcGyVTAoXEU?si=1QynJA1JbFNExC0t",
      },
      {
        id: "ted3",
        title: "TED_ How to relieve stress...",
        thumb: "/thumbnails/thumb_recommend3.png",
        url: "https://youtu.be/4c2grKhiKEw?si=LQnH35zfkTgkvZ6-", // 바꾸고 싶은 링크
      },
    ],
  },
  {
    title: "세바시 강연",
    items: [
      {
        id: "sebasi1",
        title: "세바시_ 프로 부모의 기술",
        thumb: "/thumbnails/thumb_sebasi1.png",
        url: "https://youtu.be/IT43H9tX1H8?si=2WDGSdOXvwDzKSIH",
      },
      {
        id: "sebasi2",
        title: "세바시_ 엄마도 사람입니다",
        thumb: "/thumbnails/thumb_sebasi2.png",
        url: "https://youtu.be/LzhiMTHUc9w?si=1mupXtTzy-3vU_lr",
      },
      {
        id: "sebasi3",
        title: "세바시_ 스트레스를 다루는 기술",
        thumb: "/thumbnails/thumb_sebasi3.png",
        url: "https://youtu.be/TjqegE9ngaU?si=z9dRQdvU7bMA4MoK",
      },
    ],
  },
];


const meditationSections = [
  {
    title: "함께 명상하기",
    items: [
      {
        id: "med1",
        title: "마음을 자유롭게; 걱정 극복 명상",
        thumb: "/thumbnails/thumb_act.png",
        url: "https://youtu.be/snxRls0Mdas?si=8eDqDK3n18jnOCBA",
      },
      {
        id: "med2",
        title: "Mindfulness; 10분 명상",
        thumb: "/thumbnails/thumb_mindfulness.png",
        url: "https://youtu.be/cyMxWXlX9sU?si=vhB0tGgxzgLBZgoa",
      },
      {
        id: "med3",
        title: "아침 명상",
        thumb: "/thumbnails/thumb_emotion.png",
        url: "https://youtu.be/j734gLbQFbU?si=YBAJ5GgOg3sEKJQA",
      },
    ],
  },
  {
    title: "고요한 사운드와 명상하기",
    items: [
      {
        id: "med4",
        title: "15분 평화 찾기 명상",
        thumb: "/thumbnails/thumb_meditation1.png",
        url: "https://youtu.be/W19PdslW7iw?si=EQ-cqDQM0wpH5Nyr",
      },
      {
        id: "med5",
        title: "자연 소리와 함께 숨 고르기",
        thumb: "/thumbnails/thumb_meditation2.png",
        url: "https://youtu.be/Jyy0ra2WcQQ?si=EMTacAS5nFyESKfp",
      },
      {
        id: "med6",
        title: "긍정 습관 시작하기",
        thumb: "/thumbnails/thumb_meditation3.png",
        url: "https://youtu.be/uTN29kj7e-w?si=L88_wHJP2rfnetPF",
      },
    ],
  },
];


/* ===========================
   잡담 / 장터 / 정보공유 기본 글
   =========================== */

const chatInitialPosts = [
  {
    id: 1,
    authorName: "콩이맘",
    title: "오늘 겨우 등원 성공했어요 😂",
    body:
      "아침에 또 누워서 안 일어나겠다고 버티다가,\n" +
      "감자튀김 약속하고 겨우 나왔어요... 저만 이런 거 아니죠?",
  },
  {
    id: 2,
    authorName: "민지맘",
    title: "애들 재운 뒤가 제 진짜 자유시간이죠",
    body:
      "요즘 넷플릭스 1화만 보고 자야지 → 새벽 3시 되는 마법...\n" +
      "다들 밤에 뭐하면서 버티세요?",
  },
  {
    id: 3,
    authorName: "루다맘",
    title: "오늘은 그냥 다 내려놓고 싶었던 날",
    body:
      "하루 종일 짜증만 냈던 것 같아요. 아이한테도, 남편한테도...\n" +
      "괜히 제 자신만 더 미워지고요. 그냥 어디 털어놓고 싶어서 글 써봐요.",
  },
  {
    id: 4,
    authorName: "지후맘",
    title: "카페에 혼자 나와서 커피 한 잔 중이에요",
    body:
      "30분이라도 혼자 있으니까 사람이 다시 살아나는 기분이에요.\n" +
      "이 맛에 버티나 봐요.",
  },
  {
    id: 5,
    authorName: "라라맘",
    title: "아이 재우고 과자 까먹다가 들켰어요",
    body:
      "조용히 먹고 있었는데 갑자기 아이가 일어나서...\n" +
      "결국 과자 반은 빼앗겼네요 😂",
  },
  {
    id: 6,
    authorName: "별이맘",
    title: "오늘은 좀 괜찮았던 날이라 기록해봐요",
    body:
      "하루 종일 크게 울지도 않고, 같이 그림도 그리고 산책도 했어요.\n" +
      "이런 날도 있다는 걸 기억하고 싶어요.",
  },
];

const marketInitialPosts = [
  {
    id: 1,
    authorName: "지후맘",
    authorTag: "# 감각통합용품",
    title: "감각통합 그네 중고로 내놓아요",
    body:
      "집에 설치해서 한 달 정도 사용했어요.\n" +
      "아이가 잘 안 타서 거의 새거예요. 직거래는 대전/유성구 가능해요.",
  },
  {
    id: 2,
    authorName: "하린맘",
    authorTag: "# 교구",
    title: "언어치료 교구 세트 저렴하게 드려요",
    body:
      "그림 카드, 동물 모형, 감정 카드 등 세트로 정리해두었어요.\n" +
      "필요하신 분 있으시면 댓글 주세요!",
  },
  {
    id: 3,
    authorName: "라라맘",
    authorTag: "# 책",
    title: "발달 관련 도서 5권 묶음 판매해요",
    body:
      "부모교육, 놀이치료 관련 책 위주예요.\n" +
      "겹치는 분들께 싸게 드리고 싶어요.",
  },
  {
    id: 4,
    authorName: "도윤맘",
    authorTag: "# 장난감",
    title: "원목 블록 세트 판매해요",
    body:
      "모서리도 둥글게 처리된 안전한 블록이에요.\n" +
      "생각보다 잘 안 써서 정리 중입니다.",
  },
  {
    id: 5,
    authorName: "민지맘",
    authorTag: "# VR",
    title: "VR 체험 키트 양도해요",
    body:
      "감각 자극 조절용으로 샀는데, 아이가 무서워해서 잘 안 쓰네요.\n" +
      "필요하신 분께 양도하고 싶어요.",
  },
  {
    id: 6,
    authorName: "콩이맘",
    authorTag: "# 기타",
    title: "스윙바운서 드림 또는 저렴히 판매해요",
    body:
      "사용감은 있지만 기능은 멀쩡해요.\n" +
      "필요하신 분은 댓글 남겨주세요.",
  },
];

const infoInitialPosts = [
  {
    id: 1,
    authorName: "라라맘",
    authorTag: "# 치료기관",
    title: "대전 지역 감각통합 치료실 리스트 정리했어요",
    body:
      "유성구/서구/동구 기준으로 정리해봤어요.\n" +
      "대기 기간, 비용 대략도 같이 적어두었어요.",
  },
  {
    id: 2,
    authorName: "시온맘",
    authorTag: "# 강의",
    title: "온라인 부모 교육 무료 강의 링크 공유",
    body:
      "양육 스트레스, 감정 코칭 관련해서 들을만한 강의 모아봤어요.\n" +
      "야간 시간대 강의도 있어서 듣기 편했어요.",
  },
  {
    id: 3,
    authorName: "지환아빠",
    authorTag: "# 진단시험",
    title: "발달검사 종류 간단 비교 정리",
    body:
      "K-CDR, M-CHAT, BASC 등 기본적인 검사들을 표로 정리해봤어요.\n" +
      "어떤 경우에 어떤 검사를 많이 하는지 적어두었습니다.",
  },
  {
    id: 4,
    authorName: "민지맘",
    authorTag: "# 부모교육",
    title: "ACT 기반 부모교육 워크숍 후기",
    body:
      "수용전념치료(ACT) 기반으로 한 워크숍을 다녀왔어요.\n" +
      "부모 입장에서 시도해볼 만한 연습들이 많았어요.",
  },
  {
    id: 5,
    authorName: "루다맘",
    authorTag: "# 지원제도",
    title: "발달재활서비스 바우처 정리",
    body:
      "신청 시기, 소득 기준, 지원 금액 등 최신 기준으로 정리해봤어요.\n" +
      "처음 신청하시는 분들께 도움이 되면 좋겠어요.",
  },
  {
    id: 6,
    authorName: "별이맘",
    authorTag: "# 기타",
    title: "도움됐던 유튜브 채널 공유",
    body:
      "아이 감정 코칭, 놀이 아이디어 관련해서 즐겨보는 채널들 정리해봤어요.",
  },
];

const POSTS_PER_PAGE = 3;

/* ===========================
   App 루트 컴포넌트
   =========================== */
// 가장 큰 id + 1 을 반환 (중복 id 방지용)
function getNextId(list) {
  if (!list || list.length === 0) return 1;
  return (
    list.reduce((max, item) => {
      const id = typeof item.id === "number" ? item.id : 0;
      return id > max ? id : max;
    }, 0) + 1
  );
}

export default function App() {
  const [screen, setScreen] = useState("start");
  const [qnaPosts, setQnaPosts] = useState(qnaInitialPosts);
  const [chatPosts, setChatPosts] = useState(chatInitialPosts);
  const [marketPosts, setMarketPosts] = useState(marketInitialPosts);
  const [infoPosts, setInfoPosts] = useState(infoInitialPosts);

  const [qnaPage, setQnaPage] = useState(1);
  const [chatPage, setChatPage] = useState(1);
  const [marketPage, setMarketPage] = useState(1);
  const [infoPage, setInfoPage] = useState(1);

  const [detailPost, setDetailPost] = useState(null);
  const [detailInitialComments, setDetailInitialComments] = useState([]);

  const goHome = () => setScreen("home");
  const goBoardHome = () => setScreen("boardHome");
  const goMyPage = () => setScreen("mypage");

  const openPostInDetail = (post, seedComments = []) => {
    setDetailPost(post);
    setDetailInitialComments(seedComments);
    setScreen("postDetail");
  };

  return (
    <div className="App">
      <div className="phone">
        {/* START */}
        {screen === "start" && <StartScreen onStart={() => setScreen("home")} />}

        {/* 홈 */}
        {screen === "home" && (
          <HomeScreen
            goToSelfCheck={() => setScreen("selfCheck")}
            goToBoard={goBoardHome}
            goToMyPage={goMyPage}
            goToLecture={() => setScreen("lecture")}
            goToMeditation={() => setScreen("meditation")}
          />
        )}

        {/* 강연듣기 */}
        {screen === "lecture" && (
          <LectureScreen
            goHome={goHome}
            goBoard={goBoardHome}
            goMyPage={goMyPage}
          />
        )}

        {/* 명상하기 */}
        {screen === "meditation" && (
          <MeditationScreen
            goHome={goHome}
            goBoard={goBoardHome}
            goMyPage={goMyPage}
          />
        )}


        {/* 자가진단 */}
        {screen === "selfCheck" && <SelfCheckScreen goHome={goHome} />}

        {/* 게시판 홈 */}
        {screen === "boardHome" && (
          <BoardHomeScreen
            goHome={goHome}
            openHotPost={(id) => {
              const post = boardPosts.find((p) => p.id === id);
              if (!post) return;
              openPostInDetail(post, initialComments[id] || []);
            }}
            goQna={() => setScreen("qnaList")}
            goChat={() => setScreen("chatList")}
            goMarket={() => setScreen("marketList")}
            goInfo={() => setScreen("infoList")}
            goMyPage={goMyPage}
          />
        )}

        {/* 상세 화면 */}
        {screen === "postDetail" && detailPost && (
          <BoardDetailScreen
            post={detailPost}
            initialComments={detailInitialComments}
            goBack={goBoardHome}
          />
        )}

        {/* Q&A */}
        {screen === "qnaList" && (
          <QnaListScreen
            goBack={goBoardHome}
            goWrite={() => setScreen("qnaWrite")}
            posts={qnaPosts}
            currentPage={qnaPage}
            setPage={setQnaPage}
            openPost={(post) => openPostInDetail(post, [])}
          />
        )}
        {screen === "qnaWrite" && (
          <QnaWriteScreen
            goBack={() => {
              setScreen("qnaList");
              setQnaPage(1);              // 새 글 쓰고 나오면 무조건 1페이지로
            }}
            addPost={(newPost) =>
              setQnaPosts((prev) => [
                { id: getNextId(prev), ...newPost },
                ...prev,
              ])
            }
          />
        )}


        {/* 잡담 */}
        {screen === "chatList" && (
          <ChatListScreen
            goBack={goBoardHome}
            goWrite={() => setScreen("chatWrite")}
            posts={chatPosts}
            currentPage={chatPage}
            setPage={setChatPage}
            openPost={(post) => openPostInDetail(post, [])}
          />
        )}
        {screen === "chatWrite" && (
          <ChatWriteScreen
            goBack={() => {
              setScreen("chatList");
              setChatPage(1);
            }}
            addPost={(newPost) =>
              setChatPosts((prev) => [
                { id: getNextId(prev), ...newPost },
                ...prev,
              ])
            }
          />
        )}



        {/* 장터 */}
        {screen === "marketList" && (
          <MarketListScreen
            goBack={goBoardHome}
            goWrite={() => setScreen("marketWrite")}
            posts={marketPosts}
            currentPage={marketPage}
            setPage={setMarketPage}
            openPost={(post) => openPostInDetail(post, [])}
          />
        )}
        {screen === "marketWrite" && (
          <MarketWriteScreen
            goBack={() => {
              setScreen("marketList");
              setMarketPage(1);
            }}
            addPost={(newPost) =>
              setMarketPosts((prev) => [
                { id: getNextId(prev), ...newPost },
                ...prev,
              ])
            }
          />
        )}



        {/* 정보공유 */}
        {screen === "infoList" && (
          <InfoListScreen
            goBack={goBoardHome}
            goWrite={() => setScreen("infoWrite")}
            posts={infoPosts}
            currentPage={infoPage}
            setPage={setInfoPage}
            openPost={(post) => openPostInDetail(post, [])}
          />
        )}
        {screen === "infoWrite" && (
          <InfoWriteScreen
            goBack={() => {
              setScreen("infoList");
              setInfoPage(1);
            }}
            addPost={(newPost) =>
              setInfoPosts((prev) => [
                { id: getNextId(prev), ...newPost },
                ...prev,
              ])
            }
          />
        )}


        {/* 마이페이지 */}
        {screen === "mypage" && (
          <MyPageScreen goHome={goHome} goBoardHome={goBoardHome} />
        )}

        {/* 홈 인디케이터 */}
        <div className="home-indicator" />

      </div>
    </div>
  );
}

/* ===========================
   START 화면
   =========================== */

function StartScreen({ onStart }) {
  return (
    <main className="start-screen">
      <h1 className="logo-text">MOM-O</h1>
      <img src="/peach.png" alt="peach" className="peach-img" />
      <button className="start-btn" onClick={onStart}>
        START !
      </button>
    </main>
  );
}

/* ===========================
   홈 화면
   =========================== */

function HomeScreen({
  goToSelfCheck,
  goToBoard,
  goToMyPage,
  goToLecture,
  goToMeditation,
}) {
  
  const openMiniGame = () => {
    window.open("https://jihwan0213.itch.io/momo", "_blank");
    // 혹시 gd 링크 쓰고 싶으면 이걸로 바꿔도 됨:
    // window.open("https://gd.games/games/8cd7c671-5baf-44f4-8ba2-8a1492cfacd3", "_blank");
  };

  return (
    <div className="home-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="home-scroll">
        <section className="chip-section">
          <div className="chip-row">
            <button className="chip" onClick={goToSelfCheck}>
              <span className="chip-icon">📋</span>
              <span className="chip-label">자가진단</span>
            </button>
            <button className="chip" onClick={goToLecture}>
              <span className="chip-icon">🎧</span>
              <span className="chip-label">강연듣기</span>
            </button>

            <button className="chip" onClick={goToMeditation}>
              <span className="chip-icon">🧘‍♀️</span>
              <span className="chip-label">명상</span>
            </button>
            <button className="chip" onClick={openMiniGame}>
              <span className="chip-icon">🎮</span>
              <span className="chip-label">미니게임</span>
            </button>
          </div>
        </section>

        <section className="section">
          <p className="section-title">
            오늘의 상태를 토대로 추천하는 강연이에요 😊
          </p>

          <div className="card-row">
            <a
              className="card video-card"
              href="https://youtu.be/deyHwDkG7oc?si=Yl1zEeezLJXoJlqj"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/thumbnails/thumb_recommend1.png"
                alt="강연 1"
                className="video-thumb-img"
              />
              <p className="video-title">TED_ Not all parents are good</p>
            </a>

            <a
              className="card video-card"
              href="https://youtu.be/RcGyVTAoXEU?si=1QynJA1JbFNExC0t"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="/thumbnails/thumb_recommend2.png"
                alt="강연 2"
                className="video-thumb-img"
              />
              <p className="video-title">TED_ How to make stress...</p>
            </a>
          </div>
        </section>

        <section className="section">
          <p className="section-title">
            함께 명상하며 생각을 정리하고 같이 받아들여봐요 🌿
          </p>

          <a
            className="card big-card"
            href="https://youtu.be/snxRls0Mdas?si=8eDqDK3n18jnOCBA"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/thumbnails/thumb_act.png"
              alt="ACT 명상"
              className="big-card-img"
            />
            <p className="big-card-title">마음을 자유롭게; 걱정 극복 명상</p>
          </a>

          <a
            className="card big-card"
            href="https://youtu.be/2P-8SvkcHq0?si=GlWG5A7LNwymC4Wu"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/thumbnails/thumb_mindfulness.png"
              alt="Mindfulness"
              className="big-card-img"
            />
            <p className="big-card-title">Mindfullness; 소리 중심 명상</p>
          </a>

          <a
            className="card big-card"
            href="https://youtu.be/u3yCdY6rNKI?si=H54WwY5DRifGvv2K"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/thumbnails/thumb_emotion.png"
              alt="아침 명상"
              className="big-card-img"
            />
            <p className="big-card-title">아침 명상</p>
          </a>
        </section>
      </div>

      <nav className="tabbar">
        <button className="tab active">홈</button>
        <button className="tab" onClick={goToBoard}>
          게시판
        </button>
        <button className="tab" onClick={goToMyPage}>
          마이페이지
        </button>
      </nav>
    </div>
  );
}

/* ===========================
   강연듣기 화면
   =========================== */

function LectureScreen({ goHome, goBoard, goMyPage }) {
  return (
    <div className="board-screen">
      {/* 상태바 */}
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      {/* 헤더 */}
      <div className="board-header">
        <button className="icon-btn" onClick={goHome}>
          ‹
        </button>
        <div className="board-title">강연듣기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      {/* 내용 */}
      <div className="lecture-scroll">
        {lectureSections.map((section) => (
          <section className="lecture-section" key={section.title}>
            <h2 className="lecture-section-title">{section.title}</h2>

            {/* 가로 스크롤 영역 */}
            <div className="lecture-row">
              {section.items.map((v) => (
                <a
                  key={v.id}
                  className="lecture-card"
                  href={v.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={v.thumb}
                    alt={v.title}
                    className="lecture-thumb"
                  />
                  <p className="lecture-card-title">{v.title}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 탭바 */}
      <nav className="tabbar">
        <button className="tab active" onClick={goHome}>
          홈
        </button>
        <button className="tab" onClick={goBoard}>
          게시판
        </button>
        <button className="tab" onClick={goMyPage}>
          마이페이지
        </button>
      </nav>
    </div>
  );
}


/* ===========================
   명상하기 화면
   =========================== */

function MeditationScreen({ goHome, goBoard, goMyPage }) {
  return (
    <div className="board-screen">
      {/* 상태바 */}
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      {/* 헤더 */}
      <div className="board-header">
        <button className="icon-btn" onClick={goHome}>
          ‹
        </button>
        <div className="board-title">명상하기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      {/* 내용 */}
      <div className="lecture-scroll">
        {meditationSections.map((section) => (
          <section className="lecture-section" key={section.title}>
            <h2 className="lecture-section-title">{section.title}</h2>

            <div className="lecture-row">
              {section.items.map((v) => (
                <a
                  key={v.id}
                  className="lecture-card"
                  href={v.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={v.thumb}
                    alt={v.title}
                    className="lecture-thumb"
                  />
                  <p className="lecture-card-title">{v.title}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 탭바 */}
      <nav className="tabbar">
        <button className="tab active" onClick={goHome}>
          홈
        </button>
        <button className="tab" onClick={goBoard}>
          게시판
        </button>
        <button className="tab" onClick={goMyPage}>
          마이페이지
        </button>
      </nav>
    </div>
  );
}



/* ===========================
   자가진단 챗봇 화면
   =========================== */

function SelfCheckScreen({ goHome }) {
  const [tab, setTab] = useState("today");
  const [todayMessages, setTodayMessages] = useState([]);
  const [lastMessages, setLastMessages] = useState([]);
  const [step, setStep] = useState(0);
  const [lastStep, setLastStep] = useState(0);
  const [input, setInput] = useState("");

  const todayIntroPlayed = useRef(false);
  const lastIntroPlayed = useRef(false);
  const sendingRef = useRef(false);

  const todayIntro = [
    "민지맘님 안녕하세요 😊 챗봇 모모예요.\n민지맘님의 간단한 상태를 체크하기 위한 18가지 정도의 문항을 물어볼게요!",
    "Q1. 나는 부모 역할을 수행하는 것이 행복하다.",
    "1~5점 중 해당되는 숫자를 적어주세요!",
  ];

  const lastIntroFirst =
    "민지맘님 안녕하세요 ☺️ 챗봇 모모예요.\n민지맘님은 최근 한달에 한 번 정도 자가진단을 하셨네요! 언제 진행하신 걸 보여드릴까요?";

  // 오늘 인트로
  useEffect(() => {
    if (tab !== "today") return;
    if (todayIntroPlayed.current) return;
    todayIntroPlayed.current = true;

    todayIntro.forEach((text, i) => {
      setTimeout(() => {
        setTodayMessages((prev) => [...prev, { sender: "bot", text }]);
      }, 600 + i * 900);
    });
  }, [tab]);

  // 지난번 인트로
  useEffect(() => {
    if (tab !== "last") return;
    if (lastIntroPlayed.current) return;
    lastIntroPlayed.current = true;

    setTimeout(() => {
      setLastMessages((prev) => [
        ...prev,
        { sender: "bot", text: lastIntroFirst },
      ]);
    }, 600);
  }, [tab]);

  const handleSend = () => {
    if (!input.trim()) return;
    if (sendingRef.current) return;
    sendingRef.current = true;
    setTimeout(() => {
      sendingRef.current = false;
    }, 120);

    const text = input.trim();
    setInput("");

    if (tab === "today") {
      setTodayMessages((prev) => [...prev, { sender: "user", text }]);

      if (step === 0) {
        setStep(1);

        setTimeout(() => {
          setTodayMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text:
                "최근 들어 심경에 변화가 있으셨나 봐요.. 🥺\n요즘 많이 신경 쓸 일들이 있었나요?",
            },
          ]);
        }, 900);

        setTimeout(() => {
          setTodayMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text:
                "Q2. 자녀가 있다 보니 내 삶에서 선택할 수 있는 기회가 너무 적어졌다고 느낀다.",
            },
          ]);
        }, 1800);
      } else if (step === 1) {
        setStep(2);

        setTimeout(() => {
          setTodayMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text:
                "답해주셔서 감사합니다, 민지맘님 💕\n오늘의 점수는 63점으로 '높은 스트레스'구간에 속해요.\n잠깐 숨 고르기 하면서, 홈 화면의 명상 영상과 함께 짧게 쉬어가는 건 어떠세요? 🌿",
            },
          ]);
        }, 900);
      }
      return;
    }

    // 지난번 탭
    setLastMessages((prev) => [...prev, { sender: "user", text }]);

    if (lastStep === 0) {
      setLastStep(1);

      setTimeout(() => {
        setLastMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text:
              "지난번 점수는 48점이었어요. 스트레스가 낮다고 할 수는 없지만, 보통의 수준이었어요.",
          },
        ]);
      }, 900);

      setTimeout(() => {
        setLastMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text:
              '하지만 오늘은 63점으로 "높은 스트레스" 구간에 속해요.\n요즘 많이 피곤하셨을 수도 있어요 🥺',
          },
        ]);
      }, 1800);

      setTimeout(() => {
        setLastMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text:
              "민지맘님의 지금 상태에 도움이 될 만한 영상들을 알고리즘에 띄워드릴까요?",
          },
        ]);
      }, 2700);
    } else if (lastStep === 1) {
      setLastStep(2);

      setTimeout(() => {
        setLastMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text:
              "네 알겠습니다🍃 방금 추천에 띄워드렸어요! 조금이나마 도움이 되길 바래요😊",
          },
        ]);
      }, 900);
    }
  };

  const activeMessages = tab === "today" ? todayMessages : lastMessages;

  return (
    <div className="chat-screen">
      {/* 상태바 */}
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      {/* 헤더 */}
      <div className="chat-header">
        <button className="back-btn" onClick={goHome}>
          ‹
        </button>
        <div className="chat-title">
          자가진단 챗봇 <span className="chat-title-emoji">🍑</span>
        </div>
      </div>

      {/* 탭 */}
      <div className="chat-tabs">
        <button
          className={`chat-tab ${tab === "today" ? "active" : ""}`}
          onClick={() => setTab("today")}
        >
          오늘의 자가진단
        </button>
        <button
          className={`chat-tab ${tab === "last" ? "active" : ""}`}
          onClick={() => setTab("last")}
        >
          지난번의 자가진단
        </button>
      </div>

      {/* 채팅 목록 */}
      <div className="chat-content">
        {activeMessages.map((m, idx) => {
          const isBot = m.sender === "bot";
          const isFirstBotOfGroup =
            isBot && (idx === 0 || activeMessages[idx - 1]?.sender !== "bot");

          return (
            <div
              key={idx}
              className={`chat-row ${isBot ? "bot" : "user"}`}
            >
              {/* ✅ 봇의 “첫 번째 말풍선” 에만 아바타 보여주기 */}
              {isBot && isFirstBotOfGroup && (
                <div className="chat-avatar">🍑</div>
              )}

              {/* 나머지는 그냥 말풍선만 */}
              <div className={`chat-bubble ${isBot ? "bot" : "user"}`}>
                {m.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* 입력창 */}
      <div className="chat-input-bar">
        <input
          className="chat-input"
          placeholder="Message"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="chat-send-btn" onClick={handleSend}>
          ↑
        </button>
      </div>
    </div>
  );
}

/* ===========================
   게시판 메인 화면
   =========================== */

function BoardHomeScreen({
  goHome,
  openHotPost,
  goQna,
  goChat,
  goMarket,
  goInfo,
  goMyPage,
}) {
  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goHome}>
          ‹
        </button>
        <div className="board-title">게시판</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-scroll">
        <div className="board-search">
          <span className="search-icon">🔍</span>
          <input className="board-search-input" placeholder="Search" />
        </div>

        <section className="board-section">
          <div className="board-section-title">카테고리</div>
          <div className="board-category-grid">
            <button className="board-category-card" onClick={goQna}>
              <span className="board-category-icon">❓</span>
              <span className="board-category-label">Q&A</span>
            </button>
            <button className="board-category-card" onClick={goChat}>
              <span className="board-category-icon">💬</span>
              <span className="board-category-label">잡담</span>
            </button>
            <button className="board-category-card" onClick={goMarket}>
              <span className="board-category-icon">🛒</span>
              <span className="board-category-label">장터게시판</span>
            </button>
            <button className="board-category-card" onClick={goInfo}>
              <span className="board-category-icon">📚</span>
              <span className="board-category-label">정보공유</span>
            </button>
          </div>
        </section>

        <div className="board-divider" />

        <section className="board-section">
          <div className="board-section-title">인기 게시물</div>

          {boardPosts.map((post) => (
            <button
              key={post.id}
              className="board-post-card"
              onClick={() => openHotPost(post.id)}
            >
              <div className="board-post-main">
                <div className="board-post-nick-row">
                  <div className="board-avatar">{post.avatar}</div>
                  <div>
                    <div className="board-nickname">{post.nickname}</div>
                    <div className="board-tag">{post.tag}</div>
                  </div>
                </div>

                <div className="board-post-text">
                  <div className="board-post-title">{post.title}</div>
                  <div className="board-post-body">{post.body}</div>
                </div>

                <div className="board-post-meta">
                  <span>👁 {post.views}</span>
                  <span>👍 {post.likes}</span>
                  <span>📎 {post.scraps}</span>
                </div>
              </div>
            </button>
          ))}
        </section>
      </div>

      <nav className="tabbar">
        <button className="tab" onClick={goHome}>
          홈
        </button>
        <button className="tab active">게시판</button>
        <button className="tab" onClick={goMyPage}>
          마이페이지
        </button>
      </nav>
    </div>
  );
}

/* ===========================
   공통 상세 화면
   =========================== */

function BoardDetailScreen({ post, initialComments, goBack }) {
  const [comments, setComments] = useState(initialComments || []);
  const [commentText, setCommentText] = useState("");
  const [showStickers, setShowStickers] = useState(false);
  const sendingRef = useRef(false);

  const handleAddComment = (text) => {
    if (!text.trim()) return;
    if (sendingRef.current) return;
    sendingRef.current = true;
    setTimeout(() => {
      sendingRef.current = false;
    }, 120);

    const newComment = {
      nickname: "민지맘",
      avatar: "🍑",
      text: text.trim(),
    };
    setComments((prev) => [...prev, newComment]);
  };

  const handleSendComment = () => {
    handleAddComment(commentText);
    setCommentText("");
  };

  const handleStickerClick = (emoji) => {
    handleAddComment(emoji);
    setShowStickers(false);
  };

  const displayName = post.nickname || post.authorName || "익명";
  const displayTag = post.tag || post.authorTag || "";
  const avatar = post.avatar || "🌸";
  const hasMeta = post.views || post.likes || post.scraps;

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">게시글</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-detail-wrapper">
        <div className="board-scroll board-detail-scroll">
          <div className="board-post-card detail-main">
            <div className="board-post-main">
              <div className="board-post-nick-row">
                <div className="board-avatar">{avatar}</div>
                <div>
                  <div className="board-nickname">{displayName}</div>
                  {displayTag && <div className="board-tag">{displayTag}</div>}
                </div>
              </div>

              <div className="board-post-text">
                <div className="board-post-title">{post.title}</div>
                <div className="board-post-body">{post.body}</div>
              </div>

              {hasMeta && (
                <div className="board-post-meta">
                  {post.views && <span>👁 {post.views}</span>}
                  {post.likes && <span>👍 {post.likes}</span>}
                  {post.scraps && <span>📎 {post.scraps}</span>}
                </div>
              )}
            </div>
          </div>

          <div className="comment-list">
            {comments.map((c, idx) => (
              <div className="comment-row" key={idx}>
                <div className="comment-avatar">{c.avatar}</div>
                <div className="comment-bubble">
                  <div className="comment-nickname">{c.nickname}</div>
                  <div className="comment-text">{c.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showStickers && (
          <div className="momo-sticker-row fixed-momo-row">
            <button
              className="momo-sticker"
              onClick={() => handleStickerClick("😮‍💨")}
            >
              😮‍💨
            </button>
            <button
              className="momo-sticker"
              onClick={() => handleStickerClick("🥲")}
            >
              🥲
            </button>
            <button
              className="momo-sticker"
              onClick={() => handleStickerClick("😭")}
            >
              😭
            </button>
            <button
              className="momo-sticker"
              onClick={() => handleStickerClick("🍑")}
            >
              🍑
            </button>
          </div>
        )}

        <div className="comment-input-bar">
          <button
            className="sticker-toggle-btn"
            onClick={() => setShowStickers((v) => !v)}
          >
            🙂
          </button>
          <input
            className="comment-input"
            placeholder="댓글을 입력하세요"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendComment()}
          />
          <button className="comment-send-btn" onClick={handleSendComment}>
            ↑
          </button>
        </div>
      </div>
    </div>
  );
}

/* ===========================
   공통 페이지네이션 컴포넌트
   =========================== */

function Pagination({ totalPages, currentPage, setPage }) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div
      className="pagination"
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "8px",
        margin: "16px 0 24px",
      }}
    >
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => setPage(p)}
          style={{
            minWidth: 28,
            height: 28,
            borderRadius: 999,
            border: "none",
            padding: "0 8px",
            fontSize: 12,
            backgroundColor: p === currentPage ? "#ffb7d4" : "#ffffff",
            boxShadow:
              p === currentPage
                ? "0 4px 10px rgba(0,0,0,0.12)"
                : "0 0 0 rgba(0,0,0,0)",
          }}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

/* ===========================
   Q&A 리스트 / 글쓰기
   =========================== */

function QnaListScreen({
  goBack,
  goWrite,
  posts,
  currentPage,
  setPage,
  openPost,
}) {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">Q&amp;A</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-scroll">
        <button className="qna-write-btn" onClick={goWrite}>
          ✏️ 글쓰기
        </button>

        <div className="qna-divider" />

        {pagePosts.map((post) => (
          <button
            key={post.id}
            className="board-post-card"
            onClick={() => openPost(post)}
          >
            <div className="board-post-main">
              <div className="board-post-nick-row">
                <div className="board-avatar">🌸</div>
                <div>
                  <div className="board-nickname">{post.authorName}</div>
                  <div className="board-tag">{post.authorTag}</div>
                </div>
              </div>

              <div className="board-post-text">
                <div className="board-post-title">{post.title}</div>
                <div className="board-post-body">{post.body}</div>
              </div>
            </div>
          </button>
        ))}

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

function QnaWriteScreen({ goBack, addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("언어발달장애");

  const categories = [
    "ADHD",
    "학습장애",
    "언어발달장애",
    "자폐증",
    "감각처리장애",
    "기타",
  ];

  const handleUpload = () => {
    if (!title.trim() || !body.trim()) return;

    addPost({
      authorName: "민지맘",
      authorTag: `# ${category}`,
      title: title.trim(),
      body: body.trim(),
    });

    setTitle("");
    setBody("");
    setCategory("언어발달장애");
    goBack();
  };

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">Q&amp;A 글쓰기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="qna-write-scroll">
        <input
          className="qna-input-title"
          placeholder="제목을 적어주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="qna-input-body"
          placeholder={
            "어떤 이야기를 나누고 싶으신가요?\n자유롭게 작성해주세요"
          }
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="qna-category-section">
          <div className="qna-category-title"># 카테고리</div>

          {categories.map((cat) => (
            <label key={cat} className="qna-radio-row">
              <input
                type="radio"
                className="qna-radio-input"
                name="qnaCategory"
                value={cat}
                checked={category === cat}
                onChange={() => setCategory(cat)}
              />
              <span className="qna-radio-circle" />
              <span className="qna-radio-label">{cat}</span>
            </label>
          ))}
        </div>

        <button className="qna-upload-btn" onClick={handleUpload}>
          업로드
        </button>
      </div>
    </div>
  );
}

/* ===========================
   잡담 리스트 / 글쓰기
   =========================== */

function ChatListScreen({
  goBack,
  goWrite,
  posts,
  currentPage,
  setPage,
  openPost,
}) {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">잡담</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-scroll">
        <button className="qna-write-btn" onClick={goWrite}>
          ✏️ 글쓰기
        </button>

        <div className="qna-divider" />

        {pagePosts.map((post) => (
          <button
            key={post.id}
            className="board-post-card"
            onClick={() => openPost(post)}
          >
            <div className="board-post-main">
              <div className="board-post-nick-row">
                <div className="board-avatar">💬</div>
                <div>
                  <div className="board-nickname">{post.authorName}</div>
                </div>
              </div>

              <div className="board-post-text">
                <div className="board-post-title">{post.title}</div>
                <div className="board-post-body">{post.body}</div>
              </div>
            </div>
          </button>
        ))}

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

function ChatWriteScreen({ goBack, addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleUpload = () => {
    if (!title.trim() || !body.trim()) return;

    addPost({
      authorName: "민지맘",
      title: title.trim(),
      body: body.trim(),
    });

    setTitle("");
    setBody("");
    goBack();
  };

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">잡담 글쓰기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="qna-write-scroll">
        <input
          className="qna-input-title"
          placeholder="제목을 적어주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="qna-input-body"
          placeholder={"자유롭게 오늘 이야기를 적어주세요"}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <button className="qna-upload-btn" onClick={handleUpload}>
          업로드
        </button>
      </div>
    </div>
  );
}

/* ===========================
   장터 리스트 / 글쓰기
   =========================== */

function MarketListScreen({
  goBack,
  goWrite,
  posts,
  currentPage,
  setPage,
  openPost,
}) {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">장터게시판</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-scroll">
        <button className="qna-write-btn" onClick={goWrite}>
          ✏️ 글쓰기
        </button>

        <div className="qna-divider" />

        {pagePosts.map((post) => (
          <button
            key={post.id}
            className="board-post-card"
            onClick={() => openPost(post)}
          >
            <div className="board-post-main">
              <div className="board-post-nick-row">
                <div className="board-avatar">🛒</div>
                <div>
                  <div className="board-nickname">{post.authorName}</div>
                  {post.authorTag && (
                    <div className="board-tag">{post.authorTag}</div>
                  )}
                </div>
              </div>

              <div className="board-post-text">
                <div className="board-post-title">{post.title}</div>
                <div className="board-post-body">{post.body}</div>
              </div>
            </div>
          </button>
        ))}

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

function MarketWriteScreen({ goBack, addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("교구");

  const categories = ["교구", "VR", "책", "감각통합용품", "장난감", "기타"];

  const handleUpload = () => {
    if (!title.trim() || !body.trim()) return;

    addPost({
      authorName: "민지맘",
      authorTag: `# ${category}`,
      title: title.trim(),
      body: body.trim(),
    });

    setTitle("");
    setBody("");
    setCategory("교구");
    goBack();
  };

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">장터 글쓰기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="qna-write-scroll">
        <input
          className="qna-input-title"
          placeholder="제목을 적어주세요 (예: 감각통합 그네 판매)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="qna-input-body"
          placeholder={"제품 상태, 사용 기간, 가격, 거래 방법 등을 적어주세요"}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="qna-category-section">
          <div className="qna-category-title"># 카테고리</div>

          {categories.map((cat) => (
            <label key={cat} className="qna-radio-row">
              <input
                type="radio"
                className="qna-radio-input"
                name="marketCategory"
                value={cat}
                checked={category === cat}
                onChange={() => setCategory(cat)}
              />
              <span className="qna-radio-circle" />
              <span className="qna-radio-label">{cat}</span>
            </label>
          ))}
        </div>

        <button className="qna-upload-btn" onClick={handleUpload}>
          업로드
        </button>
      </div>
    </div>
  );
}

/* ===========================
   정보공유 리스트 / 글쓰기
   =========================== */

function InfoListScreen({
  goBack,
  goWrite,
  posts,
  currentPage,
  setPage,
  openPost,
}) {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">정보공유</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="board-scroll">
        <button className="qna-write-btn" onClick={goWrite}>
          ✏️ 글쓰기
        </button>

        <div className="qna-divider" />

        {pagePosts.map((post) => (
          <button
            key={post.id}
            className="board-post-card"
            onClick={() => openPost(post)}
          >
            <div className="board-post-main">
              <div className="board-post-nick-row">
                <div className="board-avatar">📚</div>
                <div>
                  <div className="board-nickname">{post.authorName}</div>
                  {post.authorTag && (
                    <div className="board-tag">{post.authorTag}</div>
                  )}
                </div>
              </div>

              <div className="board-post-text">
                <div className="board-post-title">{post.title}</div>
                <div className="board-post-body">{post.body}</div>
              </div>
            </div>
          </button>
        ))}

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

function InfoWriteScreen({ goBack, addPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState("강의");

  const categories = ["강의", "치료기관", "진단시험", "부모교육", "지원제도", "기타"];

  const handleUpload = () => {
    if (!title.trim() || !body.trim()) return;

    addPost({
      authorName: "민지맘",
      authorTag: `# ${category}`,
      title: title.trim(),
      body: body.trim(),
    });

    setTitle("");
    setBody("");
    setCategory("강의");
    goBack();
  };

  return (
    <div className="board-screen">
      <header className="home-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="board-header">
        <button className="icon-btn" onClick={goBack}>
          ‹
        </button>
        <div className="board-title">정보공유 글쓰기</div>
        <button className="icon-btn">⤴︎</button>
      </div>

      <div className="qna-write-scroll">
        <input
          className="qna-input-title"
          placeholder="제목을 적어주세요"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="qna-input-body"
          placeholder={"공유하고 싶은 정보, 링크, 후기 등을 적어주세요"}
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="qna-category-section">
          <div className="qna-category-title"># 카테고리</div>

          {categories.map((cat) => (
            <label key={cat} className="qna-radio-row">
              <input
                type="radio"
                className="qna-radio-input"
                name="infoCategory"
                value={cat}
                checked={category === cat}
                onChange={() => setCategory(cat)}
              />
              <span className="qna-radio-circle" />
              <span className="qna-radio-label">{cat}</span>
            </label>
          ))}
        </div>

        <button className="qna-upload-btn" onClick={handleUpload}>
          업로드
        </button>
      </div>
    </div>
  );
}

/* ===========================
   마이페이지 화면
   =========================== */

function MyPageScreen({ goHome, goBoardHome }) {
  return (
    <div className="mypage-screen">
      <header className="home-top mypage-top">
        <div className="status-left">9:41</div>
        <div className="status-right">
          <div className="cell-bars">
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
            <span className="cell-bar" />
          </div>
          <div className="battery">
            <div className="battery-body">
              <div className="battery-level" />
            </div>
            <div className="battery-cap" />
          </div>
        </div>
      </header>

      <div className="mypage-header">
        <button className="icon-btn" onClick={goHome}>
          ‹
        </button>
        <div className="mypage-title">마이페이지</div>
        <div className="icon-btn-placeholder" />
      </div>

      <div className="mypage-scroll">
        <div className="mypage-profile-row">
          <div className="mypage-avatar">
            <img src="/peach.png" alt="avatar" />
          </div>
          <div className="mypage-profile-text">
            <div className="mypage-name">민지맘</div>
            <div className="mypage-id">@ psychology123</div>
          </div>
        </div>

        <div className="mypage-line" />

        <div className="mypage-item">아이디</div>
        <div className="mypage-item">비밀번호 변경</div>

        <div className="mypage-line" />

        <div className="mypage-section-label">커뮤니티</div>
        <div className="mypage-item">알림</div>
        <div className="mypage-item">스크랩</div>
        <div className="mypage-item">좋아요 한 게시물</div>
        <div className="mypage-item">댓글 단 게시물</div>

        <div className="mypage-dashed-line" />

        <div className="mypage-section-label">기타</div>
        <div className="mypage-item">회원탈퇴</div>
        <div className="mypage-item">로그아웃</div>
      </div>

      <nav className="tabbar mypage-tabbar">
        <button className="tab" onClick={goHome}>
          홈
        </button>
        <button className="tab" onClick={goBoardHome}>
          게시판
        </button>
        <button className="tab active">마이페이지</button>
      </nav>
    </div>
  );
}
