/**
 * @file Korean «Delete your data», translated from the English text in the formal style (합니다체).
 *
 * Keeps every slot of the English document: `{email:support}` and `{route:privacy}`. The menu labels
 * in the steps are the ones Android and iOS show in Korean. The subject in the `analytics` and `email` steps is the
 * `deleteData.mailSubject` string of `locales/ko.ts`.
 */
import type { LegalDocument } from "../../types";

/** The Korean «Delete your data» document. */
export const deleteDataKo: LegalDocument = {
  intro: "이 페이지는 Kitto Studio가 만든 게임에서 데이터를 삭제하는 방법을 설명합니다.",
  inShort: [
    "계정이 없으므로 삭제할 계정도 없습니다.",
    "진행 상황과 설정은 기기에만 있습니다. 몇 번의 탭으로 직접 삭제할 수 있습니다.",
    "게임의 분석 데이터는 무작위 플레이어 ID와 함께 저희 서버에 저장됩니다. 삭제하려면 게임 설정에서 “내 데이터 삭제”를 탭하거나 그 ID를 메일로 보내 주십시오.",
    "게임에서 요청하면 저희는 7일 이내에 삭제합니다. 메일로 요청하면 30일 이내에 삭제하고 확인 메일을 보내 드립니다."
  ],
  sections: [
    {
      id: "what",
      heading: "저희가 가진 것과 가지지 않은 것",
      blocks: [
        {
          kind: "paragraph",
          html: "저희 게임에는 계정이 없습니다. 진행 상황과 설정은 기기에만 저장됩니다."
        },
        {
          kind: "paragraph",
          html: '저희 서버에는 게임이 보낸 분석 데이터가 있습니다. 이용자의 무작위 플레이어 ID와 함께 저장된 플레이 통계, 구매, 오류 보고서입니다. 이것이 무엇인지는 <a href="{route:privacy}">개인정보 처리방침</a>에 설명되어 있습니다.'
        }
      ]
    },
    {
      id: "analytics",
      heading: "분석 데이터 삭제",
      blocks: [
        { kind: "paragraph", html: "<b>게임에서</b>" },
        {
          kind: "steps",
          items: [
            "게임을 연 다음 설정을 엽니다.",
            "<b>내 데이터 삭제</b>를 탭한 다음 <b>삭제</b>를 탭합니다."
          ]
        },
        {
          kind: "list",
          items: [
            "게임은 다음에 온라인 상태가 될 때 요청을 저희 서버로 보냅니다. 저희는 요청을 받은 때부터 7일 이내에 이용자의 플레이어 ID 기록을 삭제합니다.",
            "분석이 꺼집니다. 게임 진행 상황은 그대로 남습니다.",
            "게임은 확인 메시지를 보내지 않습니다. 확인이 필요하면 메일을 이용해 주십시오."
          ]
        },
        { kind: "paragraph", html: "<b>메일로</b>" },
        {
          kind: "steps",
          items: [
            "게임을 연 다음 설정을 엽니다. <b>플레이어 ID</b>를 찾아 복사합니다.",
            "새 데이터가 수집되는 것을 원하지 않으면 같은 곳에서 분석을 끕니다.",
            "{email:support}로 제목을 “내 데이터 삭제”로 하여 메일을 보내고 플레이어 ID를 붙여 넣어 주십시오.",
            "저희는 30일 이내에 이 ID의 기록을 삭제하고 확인 메일을 보내 드립니다."
          ]
        },
        {
          kind: "list",
          items: [
            "게임을 삭제하기 전에 ID를 보내 주십시오. ID는 게임 저장 데이터 안에 있습니다. ID가 없으면 저희는 이용자의 기록을 찾을 수 없습니다. 그 경우 기록은 개인정보 처리방침에 적힌 대로 정해진 일정에 따라 삭제됩니다.",
            "분석이 켜져 있으면 삭제 후에도 게임은 계속 데이터를 보냅니다.",
            "같은 방법으로 데이터 사본을 요청할 수 있습니다. 제목에 “내 데이터 사본”이라고 적어 주십시오."
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Android에서 게임 데이터 삭제",
      blocks: [
        {
          kind: "steps",
          items: [
            "휴대폰에서 <b>설정</b>을 엽니다.",
            "<b>앱</b>을 탭합니다.",
            "게임을 찾아 탭합니다(예: <b>A Memory Missing: Merge Game</b>).",
            "<b>저장용량</b>을 탭합니다.",
            "<b>저장용량 비우기</b>를 탭합니다."
          ]
        },
        {
          kind: "paragraph",
          html: "또는 게임을 제거하면 휴대폰에서 게임 데이터가 모두 삭제됩니다. 메뉴 이름은 휴대폰마다 조금씩 다를 수 있습니다."
        }
      ]
    },
    {
      id: "iphone",
      heading: "iPhone에서 게임 데이터 삭제",
      blocks: [
        {
          kind: "steps",
          items: [
            "홈 화면에서 게임 아이콘을 길게 누릅니다.",
            "<b>앱 제거</b>를 탭합니다.",
            "<b>앱 삭제</b>를 탭한 다음 <b>삭제</b>를 탭합니다."
          ]
        },
        {
          kind: "paragraph",
          html: "앱을 삭제하면 iPhone에서 앱의 데이터가 모두 삭제됩니다."
        }
      ]
    },
    {
      id: "email",
      heading: "저희에게 메일을 보내셨다면",
      blocks: [
        {
          kind: "paragraph",
          html: "메일을 보내셨다면 저희는 이용자의 이메일 주소와 메시지를 보유하고 있습니다. 삭제를 원하시면 다음과 같이 하십시오."
        },
        {
          kind: "steps",
          items: [
            "이전에 사용한 주소에서 {email:support}로 메일을 보내 주십시오.",
            "제목은 “내 데이터 삭제”로 해 주십시오.",
            "저희는 30일 이내에 메시지를 삭제하고 확인 메일을 보내 드립니다."
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "삭제되는 것과 보관되는 것",
      blocks: [
        {
          kind: "list",
          items: [
            "저희 서버에 이용자의 플레이어 ID와 함께 저장된 기록: 이벤트, 구매, 오류 보고서, 일별 활동. 게임에서 또는 메일로 요청하시면 저희가 삭제합니다.",
            "메일과 이메일 주소. 요청하시면 저희가 삭제합니다.",
            "게임 진행 상황과 설정. 이용자가 기기에서 직접 삭제합니다."
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "문의",
      blocks: [
        {
          kind: "paragraph",
          html: '{email:support}로 메일을 보내 주십시오. 데이터 처리 방식은 <a href="{route:privacy}">개인정보 처리방침</a>에 설명되어 있습니다.'
        }
      ]
    }
  ]
};
