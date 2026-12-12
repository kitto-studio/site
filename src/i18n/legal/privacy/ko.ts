/**
 * @file Korean «Privacy Policy», translated from the English text in the formal style (합니다체).
 *
 * Keeps every slot of the English document: `{email:support}` and `{route:deleteData}`.
 * Since 2026-12-12 it names the country the server works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The Korean «Privacy Policy» document. */
export const privacyKo: LegalDocument = {
  intro:
    "이 방침은 Kitto 게임을 플레이하거나 kitto.studio를 방문하거나 저희에게 메일을 보낼 때 이용자의 정보가 어떻게 처리되는지 설명합니다. 간단히 말해, 진행 상황은 기기에 남습니다. 게임은 플레이 방식에 관한 통계와 오류 보고서를 무작위 플레이어 ID와 함께 저희에게 보냅니다. 게임 설정에서 이를 끌 수 있습니다.",
  inShort: [
    "저희 게임은 진행 상황과 설정을 기기에만 저장합니다.",
    "게임은 플레이 통계와 오류 보고서를 무작위 플레이어 ID와 함께 저희에게 보냅니다. 이 ID는 이용자의 이름도, 이메일도, 기기도 아닙니다.",
    "게임 설정에서 언제든지 분석을 끌 수 있습니다.",
    "계정, 광고, 앱 간 추적이 없습니다. 이용자의 데이터를 판매하거나 공유하지 않습니다.",
    "메일을 보내시면 그 주소는 답장하는 데에만 사용합니다."
  ],
  sections: [
    {
      id: "who",
      heading: "저희 소개",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio는 휴대폰용 퍼즐 게임을 만드는 작은 가족 스튜디오입니다. Kitto Studio는 개인인 Hanna Kucherenko(주소: Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spain)가 운영하며, 운영자는 이 방침에 설명된 정보에 대한 책임을 지고 이 데이터의 컨트롤러(개인정보처리자)입니다. {email:support}로 연락하실 수 있습니다."
        }
      ]
    },
    {
      id: "scope",
      heading: "이 방침의 적용 범위",
      blocks: [
        { kind: "paragraph", html: "이 방침은 다음에 적용됩니다." },
        {
          kind: "list",
          items: [
            '저희 게임. 앱 ID는 studio.kitto로 시작합니다(예: <span translate="no">studio.kitto.memorymissing</span>). 첫 번째 게임은 A Memory Missing: Merge Game이며 아직 출시되지 않았습니다.',
            "저희 웹사이트 kitto.studio.",
            "{email:support}로 보내신 메일."
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "기기에 남는 것",
      blocks: [
        {
          kind: "paragraph",
          html: "저희 게임은 진행 상황과 설정을 기기에만 저장합니다. 이를 저희나 다른 누구에게도 전송하지 않습니다."
        },
        {
          kind: "list",
          items: [
            "<strong>계정 없음.</strong> 가입하거나 로그인할 필요가 없습니다.",
            "<strong>광고 없음.</strong> 저희 게임에는 광고가 표시되지 않으며 이용자의 광고 ID를 사용하지 않습니다.",
            "<strong>추적 없음.</strong> 앱, 게임, 웹사이트를 넘나들며 이용자를 추적하지 않습니다.",
            "<strong>데이터 수집 SDK 없음.</strong> 개인정보를 수집하는 서드파티 SDK를 사용하지 않습니다. 분석은 저희가 직접 만든 것이며 저희 서버에서 실행됩니다."
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "게임이 저희에게 보내는 것",
      blocks: [
        {
          kind: "paragraph",
          html: '저희 게임은 저희가 직접 만든 도구인 Moku Analytics를 사용합니다. 이 도구는 다음 정보를 <span translate="no">analytics.kitto.studio</span>에 있는 저희 서버로 보냅니다.'
        },
        {
          kind: "list",
          items: [
            "<strong>무작위 플레이어 ID.</strong> 다음 섹션을 참고하십시오.",
            "<strong>게임을 플레이하는 방식.</strong> 세션이 시작되고 끝나는 시점, 이용자가 시작하거나 완료하거나 실패한 게임 단계, 이용자가 얻고 쓴 게임 내 재화, 이용자가 보고 연 상품 제안.",
            "<strong>구매.</strong> 구매가 시작, 완료, 실패 또는 취소되었다는 사실, 그리고 어떤 상품이었는지. 가격과 결제 정보는 보내지 않습니다.",
            "<strong>기술 데이터.</strong> 게임 버전, iOS 또는 Android와 그 버전, 게임이 읽을 수 있는 경우 기기 모델, 메모리 용량, 게임 언어, 기기 설정에 지정된 지역, 프레임 속도와 메모리 사용량.",
            "<strong>이용자의 국가.</strong> 게임이 통계를 보낼 때 저희 서버는 요청의 IP 주소로 이용자의 국가를 파악합니다. 국가만 파악하며 그보다 정확한 정보는 파악하지 않습니다. 도시도, 지역도, 좌표도 없습니다. VPN을 사용하면 VPN의 국가가 됩니다.",
            "<strong>오류 보고서.</strong> 오류 유형, 오류 메시지와 저희 코드에서의 위치, 이용자가 보고 있던 화면, 오류 직전의 마지막 게임 이벤트."
          ]
        },
        { kind: "paragraph", html: "저희가 수집하지 않는 것은 다음과 같습니다." },
        {
          kind: "list",
          items: [
            "이용자의 IP 주소는 저장하지 않습니다. 저희는 이를 이용자의 국가를 파악하고 한 주소에서 오는 요청 수를 제한하는 데에만 사용합니다. 이용자의 정확한 위치는 수집하지 않습니다. GPS도, 도시도, 상세 주소도 수집하지 않습니다.",
            "이름, 이메일, 전화번호, 연락처, 사진을 수집하지 않습니다.",
            "광고 ID와 기기 ID를 수집하지 않습니다.",
            "이용자가 입력하는 텍스트를 수집하지 않습니다. 게임에는 채팅이 없습니다."
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "이용자의 플레이어 ID",
      blocks: [
        {
          kind: "list",
          items: [
            "게임은 분석을 처음 보낼 때 무작위 플레이어 ID를 만듭니다. 이 ID는 무작위 문자 22개입니다.",
            "이 ID는 기기에 있는 게임 저장 데이터에 보관됩니다. 게임 설정에서 볼 수 있습니다.",
            "이 ID는 게임 하나만을 위해 만들어집니다. 다른 Kitto 게임에는 다른 ID가 있으며, 저희는 이들을 서로 연결하지 않습니다.",
            "이 ID는 이용자의 기기, 이름, 이메일, 광고 ID와 연결되어 있지 않습니다.",
            "게임은 13개월마다 이 ID를 새로운 무작위 ID로 바꿉니다. 그 후에는 저희에게 이용자가 새 플레이어로 보입니다.",
            "게임 설정에서 데이터를 삭제하면 이 ID는 지워집니다. 나중에 분석을 다시 켜면 게임은 새로운 무작위 ID를 만듭니다."
          ]
        },
        {
          kind: "paragraph",
          html: "이 ID는 이용자가 누구인지 저희에게 알려 주지 않습니다. 하지만 한 플레이어의 기록을 표시하므로, 법률은 이 기록을 개인정보로 취급합니다."
        }
      ]
    },
    {
      id: "purposes",
      heading: "이 데이터를 사용하는 이유",
      blocks: [
        { kind: "paragraph", html: "저희는 이 데이터를 세 가지 용도로 사용합니다." },
        {
          kind: "list",
          items: [
            "게임이 어떻게 플레이되는지 통계로 파악하여 게임을 더 좋게 만드는 것",
            "오류와 느린 화면을 찾아 고치는 것",
            "어떤 상품이 구매되는지 파악하는 것"
          ]
        },
        {
          kind: "paragraph",
          html: "법적 근거는 잘 작동하는 게임을 만드는 데 대한 저희의 정당한 이익입니다(GDPR 제6조 제1항 (f)호). 측정은 제한적입니다. 이 게임만을 위한 것이고, 저희만을 위한 것이며, 결과는 모든 플레이어를 합친 통계입니다."
        },
        {
          kind: "paragraph",
          html: "이와 별도로, 저희는 사기를 막기 위해 구매를 검증하며, 가짜로 보이는 구매에 표시를 합니다. 이는 통계의 일부가 아닙니다. 법적 근거는 사기를 방지하는 데 대한 저희의 정당한 이익입니다(GDPR 제6조 제1항 (f)호)."
        },
        {
          kind: "paragraph",
          html: "저희는 이 데이터를 광고에 사용하지 않습니다. 이용자의 프로필을 만들지 않습니다. 이용자에 대해 자동화된 결정을 내리지 않습니다. 이 데이터를 다른 출처의 데이터와 결합하지 않습니다."
        },
        {
          kind: "paragraph",
          html: "저희가 한 플레이어의 기록을 열어 보는 경우는 단 하나입니다. 그 플레이어가 지원 주소로 메일을 보내 자신의 플레이어 ID를 저희에게 알려 준 경우입니다. 저희는 그 플레이어가 요청했기 때문에 그렇게 합니다."
        },
        {
          kind: "paragraph",
          html: "이용자는 이 데이터를 저희에게 제공할 의무가 없습니다. 분석을 꺼도 게임은 똑같이 작동합니다."
        }
      ]
    },
    {
      id: "opt-out",
      heading: "분석을 끄는 방법",
      blocks: [
        {
          kind: "paragraph",
          html: "게임 설정을 열고 분석을 끄십시오."
        },
        {
          kind: "list",
          items: [
            "꺼져 있는 동안 게임은 분석을 보내지 않습니다. 이벤트도, 구매도, 오류 보고서도 보내지 않습니다.",
            "언제든지 다시 켤 수 있습니다. 그러면 게임은 이전과 같은 플레이어 ID를 사용합니다. 예외: 게임에서 데이터를 삭제한 경우에는 새 ID가 됩니다.",
            "게임은 여전히 저희 서버에 현재 시간을 요청할 수 있습니다. 이 요청에는 플레이어 ID가 들어 있지 않으며, 아무것도 저장되지 않습니다.",
            "구매 후에는 게임이 여전히 저희 서버를 통해 그 구매를 검증합니다(‘구매’ 참조). 이 검증에는 플레이어 ID가 들어 있지 않습니다."
          ]
        },
        {
          kind: "paragraph",
          html: "이 스위치가 분석에 이의를 제기하는 방법입니다. 저희에게 메일을 보내거나 이유를 밝힐 필요가 없습니다."
        }
      ]
    },
    {
      id: "retention",
      heading: "보관 기간",
      blocks: [
        {
          kind: "list",
          items: [
            "상세 기록, 즉 게임이 보낸 그대로의 이벤트와 오류 보고서: 최대 30일.",
            "이용자의 일별 활동: 32일.",
            "이용자의 플레이어 ID에 대한 한 줄(첫날, 마지막 달, 게임 버전, 플랫폼, 국가): 그 ID로 마지막으로 플레이한 달로부터 13개월 후까지. 다만 그 ID를 처음 사용한 날로부터 25개월을 넘겨 보관하지 않습니다.",
            "구매 검증 기록은 구매 후 30일이 지나면 삭제됩니다.",
            "모든 플레이어를 합친 통계에는 이용자의 플레이어 ID가 들어 있지 않습니다. 저희는 이 통계를 기간 제한 없이 보관합니다."
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "데이터를 받는 자",
      blocks: [
        {
          kind: "paragraph",
          html: '저희 서버와 그 데이터베이스는 저희 자체 계정으로 Cloudflare에서 운영됩니다. Cloudflare는 저희를 위해 저희의 지시에 따라 데이터를 처리합니다. 데이터베이스는 유럽 연합에 저장됩니다. 요청은 전 세계에서 작동하는 Cloudflare 네트워크를 거쳐 전달됩니다. EU 밖으로의 이전에 대해 Cloudflare는 EU-U.S. Data Privacy Framework(EU-미국 데이터 프라이버시 프레임워크)와 표준계약조항에 의거합니다. 이 조항은 <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a>의 일부입니다. <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare 개인정보 처리방침</a>을 확인하십시오.'
        },
        {
          kind: "paragraph",
          html: "그 외에는 누구도 이 데이터를 받지 않습니다. 광고 네트워크도, 분석 회사도, 데이터 브로커도 받지 않습니다. 저희는 이용자의 데이터를 판매하지 않으며 공유하지 않습니다."
        }
      ]
    },
    {
      id: "purchases",
      heading: "구매",
      blocks: [
        {
          kind: "paragraph",
          html: "게임에서 구매를 제공하는 경우, Apple App Store 또는 Google Play가 각자의 약관에 따라 이를 처리합니다. 저희는 이용자의 결제 정보를 받지 않습니다."
        },
        {
          kind: "paragraph",
          html: "구매 후 게임은 스토어에서 받은 구매 확인 정보를 저희 서버로 보냅니다. 저희 서버는 가짜 구매를 찾아내기 위해 Apple 또는 Google을 통해 이를 검증합니다. 이 검증에는 플레이어 ID가 들어 있지 않습니다. 저희는 구매 번호를 알아볼 수 없게 바꾼 값, 상품, 검증 결과, 날짜를 저장합니다. 이 기록은 이용자의 플레이어 ID와 연결되어 있지 않으므로, 플레이어 ID로 삭제해도 지워지지 않습니다. 구매 확인 정보 자체는 저장하지 않으며, 스토어 계정 데이터도 저장하지 않습니다."
        },
        {
          kind: "paragraph",
          html: 'Apple과 Google이 데이터를 처리하는 방식은 <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple 개인정보 처리방침</a>과 <a href="https://policies.google.com/privacy" rel="noopener">Google 개인정보처리방침</a>에서 확인하십시오.'
        }
      ]
    },
    {
      id: "email",
      heading: "저희에게 메일을 보내실 때",
      blocks: [
        {
          kind: "paragraph",
          html: "{email:support}로 메일을 보내시면 저희는 이용자의 이메일 주소와 메시지를 받습니다. 이는 답장하는 데에만 사용합니다. 법적 근거는 저희에게 메일을 보내신 분께 답변하는 데 대한 저희의 정당한 이익입니다(GDPR 제6조 제1항 (f)호)."
        },
        {
          kind: "paragraph",
          html: "도움을 드리는 데 필요한 기간 동안만 보관하며, 요청하시면 삭제합니다."
        },
        {
          kind: "paragraph",
          html: "플레이어 ID를 보내 주시면, 저희는 이용자의 기록을 찾고 요청하신 일을 처리하는 데에만 이를 사용합니다. 그러면 이용자의 이메일은 그 이메일이 삭제될 때까지 저희 메일함에서 그 ID와 연결됩니다."
        }
      ]
    },
    {
      id: "website",
      heading: "저희 웹사이트",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio는 정적 웹사이트입니다. 쿠키와 분석 도구를 사용하지 않습니다."
        },
        {
          kind: "paragraph",
          html: "테마와 언어 선택은 브라우저의 로컬 스토리지에 저장됩니다. 이 정보는 브라우저 안에만 남으며 저희는 볼 수 없습니다. 브라우저 설정에서 언제든지 지울 수 있습니다."
        },
        {
          kind: "paragraph",
          html: '호스팅 제공업체인 Cloudflare는 사이트를 안전하게 유지하고 이용자에게 전달하기 위해 서버 로그에서 IP 주소 등 기술적 데이터를 처리할 수 있습니다. <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare 개인정보 처리방침</a>을 확인하십시오.'
        }
      ]
    },
    {
      id: "children",
      heading: "아동",
      blocks: [
        {
          kind: "paragraph",
          html: "저희 게임은 만 13세 이상 플레이어를 대상으로 합니다. 만 13세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 고의로 수집하지 않습니다."
        }
      ]
    },
    {
      id: "rights",
      heading: "이용자의 권리",
      blocks: [
        {
          kind: "paragraph",
          html: "거주 지역에 따라, 예를 들어 GDPR, UK GDPR 또는 CCPA에 따라 이용자에게는 다음과 같은 권리가 있습니다."
        },
        {
          kind: "list",
          items: [
            "저희가 보유한 이용자의 개인정보에 접근하고 사본을 받을 권리",
            "이를 정정할 권리",
            "이를 삭제하도록 할 권리",
            "법이 이 권리를 부여하는 경우, 이용자의 데이터를 이동 가능한 형식으로 받을 권리",
            "저희의 이용 방식에 이의를 제기하거나 이용을 제한하도록 요청할 권리",
            '개인정보 보호 감독기관에 민원을 제기할 권리. 스페인에서는 Agencia Española de Protección de Datos(<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>)입니다.'
          ]
        },
        { kind: "paragraph", html: "권리를 행사하는 방법은 다음과 같습니다." },
        {
          kind: "list",
          items: [
            "<strong>이의 제기:</strong> 게임 설정에서 분석을 끄십시오.",
            "<strong>삭제:</strong> 게임 설정을 열고 “내 데이터 삭제”를 탭하십시오. 게임은 다음에 온라인 상태가 될 때 요청을 저희 서버로 보내고 분석을 끕니다. 저희는 요청을 받은 때부터 7일 이내에 이용자의 플레이어 ID 기록을 삭제합니다. 게임은 확인 메시지를 보내지 않습니다. 확인이 필요하면 대신 저희에게 메일을 보내 주십시오.",
            '<strong>사본 받기 또는 메일로 삭제 요청:</strong> {email:support}로 메일을 보내고 플레이어 ID를 함께 적어 주십시오. 플레이어 ID는 게임 설정에서 확인할 수 있습니다. 저희는 30일 이내에 답변합니다. 절차는 <a href="{route:deleteData}">데이터 삭제</a>에 있습니다.',
            "저희는 플레이어 ID로만 이용자의 게임 기록을 찾을 수 있습니다. ID가 없으면 어떤 기록이 이용자의 것인지 알 수 없습니다.",
            "그 밖에는 아무것도 요구하지 않습니다. 양식도, 계정도, 서류도 요구하지 않습니다."
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "방침 변경",
      blocks: [
        {
          kind: "paragraph",
          html: "이 방침을 변경하면 이 페이지와 상단의 ‘최종 업데이트’ 날짜를 업데이트합니다."
        }
      ]
    },
    {
      id: "contact",
      heading: "문의",
      blocks: [
        {
          kind: "paragraph",
          html: "개인정보에 관한 질문이 있으신가요? {email:support}로 메일을 보내 주십시오."
        }
      ]
    }
  ]
};
