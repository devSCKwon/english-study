/**
 * 기존 11개 텍스트 단어장(20260226, 20260302, 20260310, 20260506, 20260610, 20261020, 20261020_2, 20261021, 20261022, 20261023, 20261027) 일괄 이관 스크립트
 * Apps Script 편집기에서 importLegacyDatasets() 함수를 선택해 1회 실행하세요.
 */
const LEGACY_DATASETS = [
  {
    "sheetName": "20260226",
    "words": [
      {
        "word": "sister",
        "meaning": "[언니, 누나, 여동생]"
      },
      {
        "word": "aunt",
        "meaning": "이모, 고모, 숙모"
      },
      {
        "word": "father",
        "meaning": "아버지"
      },
      {
        "word": "black",
        "meaning": "검은"
      },
      {
        "word": "tooth",
        "meaning": "이"
      },
      {
        "word": "head",
        "meaning": "머리"
      },
      {
        "word": "T-shirt",
        "meaning": "티셔츠"
      },
      {
        "word": "foot",
        "meaning": "발"
      },
      {
        "word": "mouth",
        "meaning": "입"
      },
      {
        "word": "grandfather",
        "meaning": "할아버지"
      },
      {
        "word": "family",
        "meaning": "가족"
      },
      {
        "word": "long",
        "meaning": "긴"
      },
      {
        "word": "skirt",
        "meaning": "치마"
      },
      {
        "word": "wavy",
        "meaning": "물결 모양의, 웨이브가 있는"
      },
      {
        "word": "parents",
        "meaning": "부모님"
      },
      {
        "word": "shoulder",
        "meaning": "어깨"
      },
      {
        "word": "shorts",
        "meaning": "반바지"
      },
      {
        "word": "hat",
        "meaning": "모자"
      },
      {
        "word": "jeans",
        "meaning": "청바지"
      },
      {
        "word": "cap",
        "meaning": "모자"
      },
      {
        "word": "neck",
        "meaning": "목"
      },
      {
        "word": "nose",
        "meaning": "코, 후각"
      },
      {
        "word": "curly",
        "meaning": "곱슬곱슬한"
      },
      {
        "word": "socks",
        "meaning": "양말류"
      }
    ]
  },
  {
    "sheetName": "20260302",
    "words": [
      {
        "word": "family",
        "meaning": "가족"
      },
      {
        "word": "skirt",
        "meaning": "치마"
      },
      {
        "word": "wavy",
        "meaning": "물결 모양의, 웨이브가 있는"
      },
      {
        "word": "parents",
        "meaning": "부모님"
      },
      {
        "word": "shoulder",
        "meaning": "어깨"
      },
      {
        "word": "shorts",
        "meaning": "반바지"
      },
      {
        "word": "jeans",
        "meaning": "청바지"
      },
      {
        "word": "neck",
        "meaning": "목"
      },
      {
        "word": "curly",
        "meaning": "곱슬곱슬한"
      },
      {
        "word": "socks",
        "meaning": "양말류"
      },
      {
        "word": "tooth",
        "meaning": "이"
      },
      {
        "word": "head",
        "meaning": "머리"
      }
    ]
  },
  {
    "sheetName": "20260310",
    "words": [
      {
        "word": "tiger",
        "meaning": "호랑이"
      },
      {
        "word": "strawberry",
        "meaning": "딸기"
      },
      {
        "word": "candy",
        "meaning": "사탕"
      },
      {
        "word": "balloon",
        "meaning": "풍선"
      },
      {
        "word": "cucumber",
        "meaning": "오이"
      },
      {
        "word": "potato",
        "meaning": "감자"
      },
      {
        "word": "tomato",
        "meaning": "토마토"
      },
      {
        "word": "spinach",
        "meaning": "시금치"
      },
      {
        "word": "cube",
        "meaning": "정육면체, 큐브"
      },
      {
        "word": "monkey",
        "meaning": "원숭이"
      },
      {
        "word": "deer",
        "meaning": "사슴"
      },
      {
        "word": "camel",
        "meaning": "낙타"
      },
      {
        "word": "elephant",
        "meaning": "코끼리"
      },
      {
        "word": "hippo",
        "meaning": "하마"
      },
      {
        "word": "cake",
        "meaning": "케이크"
      },
      {
        "word": "water",
        "meaning": "물"
      },
      {
        "word": "pizza",
        "meaning": "피자"
      },
      {
        "word": "doll",
        "meaning": "인형"
      },
      {
        "word": "yo-yo",
        "meaning": "요요"
      },
      {
        "word": "beans",
        "meaning": "콩"
      },
      {
        "word": "milk",
        "meaning": "우유"
      },
      {
        "word": "peach",
        "meaning": "복숭아"
      },
      {
        "word": "alligator",
        "meaning": "악어"
      },
      {
        "word": "ball",
        "meaning": "공"
      }
    ]
  },
  {
    "sheetName": "20260506",
    "words": [
      {
        "word": "draw pictures",
        "meaning": "그림을 그리다"
      },
      {
        "word": "do my homework",
        "meaning": "내 숙제를 하다"
      },
      {
        "word": "worried",
        "meaning": "걱정스러운"
      },
      {
        "word": "wardrobe",
        "meaning": "옷장"
      },
      {
        "word": "chicken",
        "meaning": "닭, 치킨"
      },
      {
        "word": "spinach",
        "meaning": "시금치"
      },
      {
        "word": "alligator",
        "meaning": "악어"
      },
      {
        "word": "inline skates",
        "meaning": "인라인스케이트"
      },
      {
        "word": "cropped",
        "meaning": "짧게 깎은, 잘라낸"
      },
      {
        "word": "pajamas",
        "meaning": "잠옷"
      },
      {
        "word": "family",
        "meaning": "가족"
      },
      {
        "word": "shoulder",
        "meaning": "어깨"
      }
    ]
  },
  {
    "sheetName": "20260610",
    "words": [
      {
        "word": "cousin",
        "meaning": "사촌"
      },
      {
        "word": "pajamas",
        "meaning": "잠옷"
      },
      {
        "word": "arm",
        "meaning": "팔"
      },
      {
        "word": "socks",
        "meaning": "양말류"
      },
      {
        "word": "nose",
        "meaning": "코, 후각"
      },
      {
        "word": "uncle",
        "meaning": "삼촌, 큰아버지"
      },
      {
        "word": "mushroom",
        "meaning": "버섯"
      },
      {
        "word": "ear",
        "meaning": "귀"
      },
      {
        "word": "grandparents",
        "meaning": "조부모님"
      },
      {
        "word": "grandfather",
        "meaning": "할아버지"
      },
      {
        "word": "shorts",
        "meaning": "반바지"
      },
      {
        "word": "black",
        "meaning": "검은"
      },
      {
        "word": "straight",
        "meaning": "곧은, 생머리의"
      },
      {
        "word": "pants",
        "meaning": "바지"
      },
      {
        "word": "hand",
        "meaning": "손"
      },
      {
        "word": "father",
        "meaning": "아버지"
      },
      {
        "word": "grandmother",
        "meaning": "할머니"
      },
      {
        "word": "jeans",
        "meaning": "청바지"
      },
      {
        "word": "skirt",
        "meaning": "치마"
      },
      {
        "word": "neck",
        "meaning": "목"
      },
      {
        "word": "wavy",
        "meaning": "물결 모양의, 웨이브가 있는"
      },
      {
        "word": "leg",
        "meaning": "다리"
      },
      {
        "word": "aunt",
        "meaning": "이모, 고모, 숙모"
      },
      {
        "word": "curly",
        "meaning": "곱슬곱슬한"
      }
    ]
  },
  {
    "sheetName": "20261020",
    "words": [
      {
        "word": "deer",
        "meaning": "사슴"
      },
      {
        "word": "sauces",
        "meaning": "소스류"
      },
      {
        "word": "stormy",
        "meaning": "폭풍우치는, 격렬한"
      },
      {
        "word": "pass the ball",
        "meaning": "공을 패스하다"
      },
      {
        "word": "clean",
        "meaning": "화창한, 햇볕이 잘드는, 명랑한"
      },
      {
        "word": "brown",
        "meaning": "갈색의"
      },
      {
        "word": "play with clay",
        "meaning": "클레이를 가지고 놀다"
      },
      {
        "word": "baseball",
        "meaning": "야구"
      },
      {
        "word": "frisbee",
        "meaning": "원반던지기"
      },
      {
        "word": "art room",
        "meaning": "미술실"
      },
      {
        "word": "catch the ball",
        "meaning": "공을 잡다"
      },
      {
        "word": "bathroom",
        "meaning": "욕실"
      },
      {
        "word": "poilce officer",
        "meaning": "경찰관"
      },
      {
        "word": "candy",
        "meaning": "사탕"
      },
      {
        "word": "mother",
        "meaning": "어머니"
      },
      {
        "word": "attic",
        "meaning": "다락방"
      },
      {
        "word": "chair",
        "meaning": "의자"
      },
      {
        "word": "by car",
        "meaning": "차를 타고"
      },
      {
        "word": "crab",
        "meaning": "게"
      },
      {
        "word": "T-shirt",
        "meaning": "티셔츠"
      },
      {
        "word": "by bicycle",
        "meaning": "자전거를 타다"
      },
      {
        "word": "mop",
        "meaning": "대걸레"
      },
      {
        "word": "cat",
        "meaning": "고양이"
      },
      {
        "word": "pen",
        "meaning": "펜"
      },
      {
        "word": "marker",
        "meaning": "마커펜"
      },
      {
        "word": "by helicopter",
        "meaning": "헬기를 타고"
      },
      {
        "word": "by truck",
        "meaning": "트럭을 타고"
      },
      {
        "word": "foot",
        "meaning": "발"
      },
      {
        "word": "rock",
        "meaning": "바위"
      },
      {
        "word": "peach",
        "meaning": "복숭아"
      },
      {
        "word": "bed",
        "meaning": "침대"
      },
      {
        "word": "park",
        "meaning": "공원, 주차하다"
      },
      {
        "word": "table",
        "meaning": "탁자, 식탁"
      },
      {
        "word": "hot",
        "meaning": "뜨거운, 매운"
      },
      {
        "word": "nose",
        "meaning": "코, 후각"
      },
      {
        "word": "rug",
        "meaning": "깔개, 양탄자"
      },
      {
        "word": "whale",
        "meaning": "고래"
      },
      {
        "word": "leg",
        "meaning": "다리"
      },
      {
        "word": "cake",
        "meaning": "케이크"
      },
      {
        "word": "wolf",
        "meaning": "늑대"
      },
      {
        "word": "rainy",
        "meaning": "비가 오는"
      },
      {
        "word": "foggy",
        "meaning": "안개낀"
      },
      {
        "word": "bus stop",
        "meaning": "버스 정류장"
      },
      {
        "word": "set the table",
        "meaning": "식탁을 차리다"
      },
      {
        "word": "fry",
        "meaning": "튀기다"
      },
      {
        "word": "monkey",
        "meaning": "원숭이"
      },
      {
        "word": "church",
        "meaning": "교회"
      },
      {
        "word": "restroom",
        "meaning": "화장실"
      },
      {
        "word": "desk",
        "meaning": "책상"
      },
      {
        "word": "horse",
        "meaning": "말"
      },
      {
        "word": "strawberry",
        "meaning": "딸기"
      },
      {
        "word": "bump",
        "meaning": "혹"
      },
      {
        "word": "living room",
        "meaning": "거실"
      },
      {
        "word": "roll the ball",
        "meaning": "공을 굴리다"
      },
      {
        "word": "blond",
        "meaning": "금발의"
      },
      {
        "word": "boil",
        "meaning": "삶다"
      },
      {
        "word": "stingray",
        "meaning": "가오리"
      },
      {
        "word": "seafood",
        "meaning": "해산물"
      },
      {
        "word": "throw the ball",
        "meaning": "공을 던지다"
      },
      {
        "word": "frozen food",
        "meaning": "냉동식품"
      },
      {
        "word": "head",
        "meaning": "머리"
      },
      {
        "word": "tape",
        "meaning": "테이프"
      },
      {
        "word": "bruise",
        "meaning": "멍, 타박상"
      },
      {
        "word": "pet shop",
        "meaning": "애완동물 가게"
      },
      {
        "word": "frog",
        "meaning": "개구리"
      },
      {
        "word": "collect cards",
        "meaning": "카드를 모으다"
      },
      {
        "word": "robot",
        "meaning": "로봇"
      },
      {
        "word": "flower shop",
        "meaning": "꽃가게"
      },
      {
        "word": "sunscreen",
        "meaning": "썬크림"
      },
      {
        "word": "grains",
        "meaning": "곡류"
      },
      {
        "word": "bank",
        "meaning": "은행"
      },
      {
        "word": "toy box",
        "meaning": "장난감 상자"
      },
      {
        "word": "grass",
        "meaning": "풀, 잔디"
      },
      {
        "word": "map",
        "meaning": "지도"
      },
      {
        "word": "locker",
        "meaning": "사물함"
      },
      {
        "word": "manhole",
        "meaning": "맨홀"
      },
      {
        "word": "long",
        "meaning": "긴"
      }
    ]
  },
  {
    "sheetName": "20261020_2",
    "words": [
      {
        "word": "jump rope",
        "meaning": "줄넘기"
      },
      {
        "word": "clock",
        "meaning": "시계"
      },
      {
        "word": "golf",
        "meaning": "골프"
      },
      {
        "word": "curly",
        "meaning": "곱슬곱슬한"
      },
      {
        "word": "by bus",
        "meaning": "버스를 타고"
      },
      {
        "word": "sheep",
        "meaning": "[양, 양떼]"
      },
      {
        "word": "doghouse",
        "meaning": "개집"
      },
      {
        "word": "rash",
        "meaning": "[반점, 발진, 경솔한]"
      },
      {
        "word": "teacher",
        "meaning": "선생님"
      },
      {
        "word": "arcade",
        "meaning": "오락실"
      },
      {
        "word": "mouth",
        "meaning": "입"
      },
      {
        "word": "dolphin",
        "meaning": "돌고래"
      },
      {
        "word": "shrimp",
        "meaning": "새우"
      },
      {
        "word": "seashell",
        "meaning": "조개"
      },
      {
        "word": "seaweed",
        "meaning": "물풀"
      },
      {
        "word": "play the piano",
        "meaning": "피아노를 치다"
      },
      {
        "word": "blocks",
        "meaning": "블록"
      },
      {
        "word": "water the plants",
        "meaning": "화분에 물을 주다"
      },
      {
        "word": "pillow",
        "meaning": "베개"
      },
      {
        "word": "fan",
        "meaning": "[부채, 선풍기]"
      },
      {
        "word": "brush my teeth",
        "meaning": "이를 닦다"
      },
      {
        "word": "cow",
        "meaning": "[암소, 젖소]"
      },
      {
        "word": "play games",
        "meaning": "게임을 하다"
      },
      {
        "word": "firefighter",
        "meaning": "소방관"
      },
      {
        "word": "street light",
        "meaning": "가로등"
      },
      {
        "word": "cap",
        "meaning": "모자"
      }
    ]
  },
  {
    "sheetName": "20261021",
    "words": [
      {
        "word": "octopus",
        "meaning": "문어"
      },
      {
        "word": "surfer",
        "meaning": "서핑을 하는 사람"
      },
      {
        "word": "skirt",
        "meaning": "치마"
      },
      {
        "word": "family",
        "meaning": "가족"
      },
      {
        "word": "nurse's office",
        "meaning": "보건실"
      },
      {
        "word": "snail",
        "meaning": "달팽이"
      },
      {
        "word": "sit down",
        "meaning": "앉다"
      },
      {
        "word": "starfish",
        "meaning": "불가사리"
      },
      {
        "word": "hat",
        "meaning": "모자"
      },
      {
        "word": "globe",
        "meaning": "지구본"
      },
      {
        "word": "artist",
        "meaning": "[예술가, 화가]"
      },
      {
        "word": "book",
        "meaning": "책"
      },
      {
        "word": "apple",
        "meaning": "사과"
      },
      {
        "word": "school yard",
        "meaning": "운동장"
      },
      {
        "word": "candy store",
        "meaning": "사탕가게"
      },
      {
        "word": "inline skates",
        "meaning": "인라인스케이트"
      },
      {
        "word": "hit the ball",
        "meaning": "공을 치다"
      },
      {
        "word": "ball",
        "meaning": "공"
      },
      {
        "word": "shark",
        "meaning": "상어"
      },
      {
        "word": "sunglasses",
        "meaning": "선글라스"
      },
      {
        "word": "cook food",
        "meaning": "음식을 요리하다"
      },
      {
        "word": "smart phone",
        "meaning": "스마트폰"
      },
      {
        "word": "volleyball",
        "meaning": "배구"
      },
      {
        "word": "short",
        "meaning": "짧은"
      },
      {
        "word": "go to bed",
        "meaning": "잠자리에 들다"
      },
      {
        "word": "dairy products",
        "meaning": "유제품"
      },
      {
        "word": "puppy",
        "meaning": "강아지"
      },
      {
        "word": "soccer",
        "meaning": "축구"
      },
      {
        "word": "textbook",
        "meaning": "교과서"
      },
      {
        "word": "angry",
        "meaning": "화난"
      },
      {
        "word": "ping-pong",
        "meaning": "탁구"
      },
      {
        "word": "seahorse",
        "meaning": "해마"
      },
      {
        "word": "fish",
        "meaning": "[생선, 물고기]"
      },
      {
        "word": "office",
        "meaning": "사무실"
      },
      {
        "word": "parrot",
        "meaning": "앵무새"
      },
      {
        "word": "goat",
        "meaning": "염소"
      },
      {
        "word": "street",
        "meaning": "거리"
      },
      {
        "word": "thirsty",
        "meaning": "목마른"
      },
      {
        "word": "canned foods",
        "meaning": "깡통식품"
      },
      {
        "word": "by train",
        "meaning": "기차를 타고"
      },
      {
        "word": "by subway",
        "meaning": "지하철을 타고"
      },
      {
        "word": "sidewalk",
        "meaning": "[보도, 인도]"
      },
      {
        "word": "turtle",
        "meaning": "거북"
      },
      {
        "word": "sister",
        "meaning": "[언니, 누나, 여동생]"
      },
      {
        "word": "sketchbook",
        "meaning": "스케치북"
      },
      {
        "word": "balloon",
        "meaning": "풍선"
      },
      {
        "word": "black",
        "meaning": "검은"
      },
      {
        "word": "swimsuit",
        "meaning": "수영복"
      },
      {
        "word": "feed the fish",
        "meaning": "물고기에게 먹이를 주다"
      },
      {
        "word": "stone",
        "meaning": "돌"
      },
      {
        "word": "bored",
        "meaning": "지루한"
      },
      {
        "word": "bookstore",
        "meaning": "서점"
      }
    ]
  },
  {
    "sheetName": "20261022",
    "words": [
      {
        "word": "dog",
        "meaning": "개"
      },
      {
        "word": "car",
        "meaning": "자동차"
      },
      {
        "word": "brother",
        "meaning": "[형, 오빠, 남동생]"
      },
      {
        "word": "bedroom",
        "meaning": "침실"
      },
      {
        "word": "sell things",
        "meaning": "물건을 팔다"
      },
      {
        "word": "get up",
        "meaning": "일어나다"
      },
      {
        "word": "crosswalk",
        "meaning": "건널목"
      },
      {
        "word": "hockey",
        "meaning": "하키"
      },
      {
        "word": "shorts",
        "meaning": "반바지"
      },
      {
        "word": "hamster",
        "meaning": "햄스터"
      },
      {
        "word": "cook",
        "meaning": "[요리하다, 요리사]"
      },
      {
        "word": "sandcastle",
        "meaning": "모래성"
      },
      {
        "word": "by boat",
        "meaning": "보트를 타고"
      },
      {
        "word": "clear",
        "meaning": "[분명한, 맑은]"
      },
      {
        "word": "cloudy",
        "meaning": "[날씨가 흐린, 구름이 낀]"
      },
      {
        "word": "window",
        "meaning": "창문"
      },
      {
        "word": "mushroom",
        "meaning": "버섯모양의"
      },
      {
        "word": "toy store",
        "meaning": "장난감 가게"
      },
      {
        "word": "telephone",
        "meaning": "전화"
      },
      {
        "word": "glue",
        "meaning": "풀"
      },
      {
        "word": "mail box",
        "meaning": "우편함"
      },
      {
        "word": "parking lot",
        "meaning": "주차장"
      },
      {
        "word": "fight fire",
        "meaning": "불을 끄다"
      },
      {
        "word": "arm",
        "meaning": "팔"
      },
      {
        "word": "bounce the ball",
        "meaning": "공을 튕기다"
      },
      {
        "word": "by taxi",
        "meaning": "택시를 타고"
      }
    ]
  },
  {
    "sheetName": "20261023",
    "words": [
      {
        "word": "post office",
        "meaning": "우체국"
      },
      {
        "word": "vase",
        "meaning": "꽃병"
      },
      {
        "word": "cut",
        "meaning": "썰다"
      },
      {
        "word": "classroom",
        "meaning": "교실"
      },
      {
        "word": "sad",
        "meaning": "슬픈"
      },
      {
        "word": "tooth",
        "meaning": "이"
      },
      {
        "word": "doll",
        "meaning": "인형"
      },
      {
        "word": "river",
        "meaning": "강"
      },
      {
        "word": "shop keeper",
        "meaning": "가게주인"
      },
      {
        "word": "jeans",
        "meaning": "청바지"
      },
      {
        "word": "puddle",
        "meaning": "웅덩이"
      },
      {
        "word": "fever",
        "meaning": "열"
      },
      {
        "word": "runny nose",
        "meaning": "콧물"
      },
      {
        "word": "basketball",
        "meaning": "[농구, 농구공]"
      },
      {
        "word": "bread",
        "meaning": "빵"
      },
      {
        "word": "sick",
        "meaning": "아픈"
      },
      {
        "word": "bake",
        "meaning": "굽다"
      },
      {
        "word": "rice",
        "meaning": "[쌀, 밥]"
      },
      {
        "word": "badminton",
        "meaning": "배드민턴"
      },
      {
        "word": "take out the trash",
        "meaning": "쓰레기를 버리다"
      },
      {
        "word": "read the book",
        "meaning": "책을 읽다"
      },
      {
        "word": "bookshelf",
        "meaning": "책꽂이"
      },
      {
        "word": "peel",
        "meaning": "껍질을 벗기다"
      },
      {
        "word": "on foot",
        "meaning": "걸어서"
      },
      {
        "word": "beans",
        "meaning": "콩"
      },
      {
        "word": "grill",
        "meaning": "석쇠에 굽다"
      },
      {
        "word": "sweater",
        "meaning": "스웨터"
      },
      {
        "word": "nurse",
        "meaning": "[간호사, 보살피다]"
      },
      {
        "word": "notebook",
        "meaning": "공책"
      },
      {
        "word": "coral reef",
        "meaning": "산호"
      },
      {
        "word": "neck",
        "meaning": "목"
      },
      {
        "word": "happy",
        "meaning": "행복한"
      },
      {
        "word": "hen",
        "meaning": "암탉"
      },
      {
        "word": "hungry",
        "meaning": "배고픈"
      },
      {
        "word": "meat",
        "meaning": "고기"
      },
      {
        "word": "pet foods",
        "meaning": "사료"
      },
      {
        "word": "shoot the ball",
        "meaning": "슛을 넣다"
      }
    ]
  },
  {
    "sheetName": "20261027",
    "words": [
      {
        "word": "jump rope",
        "meaning": "줄넘기"
      },
      {
        "word": "clock",
        "meaning": "시계"
      },
      {
        "word": "golf",
        "meaning": "골프"
      },
      {
        "word": "curly",
        "meaning": "곱슬곱슬한"
      },
      {
        "word": "by bus",
        "meaning": "버스를 타고"
      },
      {
        "word": "sheep",
        "meaning": "[양, 양떼]"
      },
      {
        "word": "doghouse",
        "meaning": "개집"
      },
      {
        "word": "rash",
        "meaning": "[반점, 발진, 경솔한]"
      },
      {
        "word": "teacher",
        "meaning": "선생님"
      },
      {
        "word": "arcade",
        "meaning": "오락실"
      },
      {
        "word": "mouth",
        "meaning": "입"
      },
      {
        "word": "dolphin",
        "meaning": "돌고래"
      },
      {
        "word": "shrimp",
        "meaning": "새우"
      },
      {
        "word": "seashell",
        "meaning": "조개"
      },
      {
        "word": "seaweed",
        "meaning": "물풀"
      },
      {
        "word": "play the piano",
        "meaning": "피아노를 치다"
      },
      {
        "word": "blocks",
        "meaning": "블록"
      },
      {
        "word": "water the plants",
        "meaning": "화분에 물을 주다"
      },
      {
        "word": "pillow",
        "meaning": "베개"
      },
      {
        "word": "fan",
        "meaning": "[부채, 선풍기]"
      },
      {
        "word": "brush my teeth",
        "meaning": "이를 닦다"
      },
      {
        "word": "cow",
        "meaning": "[암소, 젖소]"
      },
      {
        "word": "play games",
        "meaning": "게임을 하다"
      },
      {
        "word": "firefighter",
        "meaning": "소방관"
      },
      {
        "word": "street light",
        "meaning": "가로등"
      },
      {
        "word": "cap",
        "meaning": "모자"
      },
      {
        "word": "octopus",
        "meaning": "문어"
      },
      {
        "word": "surfer",
        "meaning": "서핑을 하는 사람"
      },
      {
        "word": "skirt",
        "meaning": "치마"
      },
      {
        "word": "family",
        "meaning": "가족"
      },
      {
        "word": "nurse's office",
        "meaning": "보건실"
      },
      {
        "word": "snail",
        "meaning": "달팽이"
      },
      {
        "word": "sit down",
        "meaning": "앉다"
      },
      {
        "word": "starfish",
        "meaning": "불가사리"
      },
      {
        "word": "hat",
        "meaning": "모자"
      },
      {
        "word": "globe",
        "meaning": "지구본"
      },
      {
        "word": "artist",
        "meaning": "[예술가, 화가]"
      },
      {
        "word": "book",
        "meaning": "책"
      },
      {
        "word": "apple",
        "meaning": "사과"
      },
      {
        "word": "school yard",
        "meaning": "운동장"
      },
      {
        "word": "candy store",
        "meaning": "사탕가게"
      },
      {
        "word": "inline skates",
        "meaning": "인라인스케이트"
      },
      {
        "word": "hit the ball",
        "meaning": "공을 치다"
      },
      {
        "word": "ball",
        "meaning": "공"
      },
      {
        "word": "shark",
        "meaning": "상어"
      },
      {
        "word": "sunglasses",
        "meaning": "선글라스"
      },
      {
        "word": "cook food",
        "meaning": "음식을 요리하다"
      },
      {
        "word": "smart phone",
        "meaning": "스마트폰"
      },
      {
        "word": "volleyball",
        "meaning": "배구"
      },
      {
        "word": "short",
        "meaning": "짧은"
      },
      {
        "word": "go to bed",
        "meaning": "잠자리에 들다"
      },
      {
        "word": "dairy products",
        "meaning": "유제품"
      },
      {
        "word": "puppy",
        "meaning": "강아지"
      },
      {
        "word": "soccer",
        "meaning": "축구"
      },
      {
        "word": "textbook",
        "meaning": "교과서"
      },
      {
        "word": "angry",
        "meaning": "화난"
      },
      {
        "word": "ping-pong",
        "meaning": "탁구"
      },
      {
        "word": "seahorse",
        "meaning": "해마"
      },
      {
        "word": "fish",
        "meaning": "[생선, 물고기]"
      },
      {
        "word": "office",
        "meaning": "사무실"
      },
      {
        "word": "parrot",
        "meaning": "앵무새"
      },
      {
        "word": "goat",
        "meaning": "염소"
      },
      {
        "word": "street",
        "meaning": "거리"
      },
      {
        "word": "thirsty",
        "meaning": "목마른"
      },
      {
        "word": "canned foods",
        "meaning": "깡통식품"
      },
      {
        "word": "by train",
        "meaning": "기차를 타고"
      },
      {
        "word": "by subway",
        "meaning": "지하철을 타고"
      },
      {
        "word": "sidewalk",
        "meaning": "[보도, 인도]"
      },
      {
        "word": "turtle",
        "meaning": "거북"
      },
      {
        "word": "sister",
        "meaning": "[언니, 누나, 여동생]"
      },
      {
        "word": "sketchbook",
        "meaning": "스케치북"
      },
      {
        "word": "balloon",
        "meaning": "풍선"
      },
      {
        "word": "black",
        "meaning": "검은"
      },
      {
        "word": "swimsuit",
        "meaning": "수영복"
      },
      {
        "word": "feed the fish",
        "meaning": "물고기에게 먹이를 주다"
      },
      {
        "word": "stone",
        "meaning": "돌"
      },
      {
        "word": "bored",
        "meaning": "지루한"
      },
      {
        "word": "bookstore",
        "meaning": "서점"
      }
    ]
  }
];

function importLegacyDatasets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let created = 0;
  let skipped = 0;

  // 최신 날짜 시트가 왼쪽(첫 번째)에 오도록 역순으로 처리하거나 순차 생성
  for (let i = LEGACY_DATASETS.length - 1; i >= 0; i--) {
    const dataset = LEGACY_DATASETS[i];
    if (ss.getSheetByName(dataset.sheetName)) {
      skipped++;
      continue;
    }
    const sheet = ss.insertSheet(dataset.sheetName);
    const rows = [['단어', '뜻']];
    dataset.words.forEach(item => {
      rows.push([item.word, item.meaning || '']);
    });
    sheet.getRange(1, 1, rows.length, 2).setValues(rows);
    sheet.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#f1f5f9');
    sheet.setFrozenRows(1);
    created++;
  }

  Logger.log('이관 완료: 생성 ' + created + '개, 건너뜀 ' + skipped + '개');
}
