// 就活プランナー（job-hunt-planner）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'job-hunt-planner';

export const TABLES = [
  {
    "table": "job_hunt_planner_companies",
    "label": "応募企業",
    "key": "companies",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "industry",
        "field": "industry",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "priority",
        "field": "priority",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "url",
        "field": "url",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "status",
        "field": "status",
        "type": "text",
        "nullable": false,
        "enum": [
          "気になる",
          "エントリー",
          "書類選考",
          "一次面接",
          "二次面接",
          "最終面接",
          "内定",
          "お見送り",
          "辞退"
        ]
      },
      {
        "name": "memo",
        "field": "memo",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "updated",
        "field": "updated",
        "type": "date",
        "nullable": true,
        "default": null
      }
    ]
  },
  {
    "table": "job_hunt_planner_events",
    "label": "予定",
    "key": "events",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "date",
        "field": "date",
        "type": "date",
        "nullable": true,
        "default": null
      },
      {
        "name": "time",
        "field": "time",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "company_id",
        "field": "companyId",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "type",
        "field": "type",
        "type": "text",
        "nullable": false,
        "enum": [
          "説明会",
          "ES締切",
          "面接",
          "筆記試験",
          "インターン",
          "その他"
        ]
      },
      {
        "name": "place",
        "field": "place",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "memo",
        "field": "memo",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "done",
        "field": "done",
        "type": "boolean",
        "nullable": false,
        "default": false
      }
    ]
  },
  {
    "table": "job_hunt_planner_es",
    "label": "ESの設問と回答",
    "key": "es",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "company_id",
        "field": "companyId",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "question",
        "field": "question",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "answer",
        "field": "answer",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "limit",
        "field": "limit",
        "type": "integer",
        "nullable": false,
        "default": 0
      }
    ]
  },
  {
    "table": "job_hunt_planner_qa",
    "label": "面接の質問と回答メモ",
    "key": "qa",
    "kind": "list",
    "pk": [
      "id"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "id",
        "field": "id",
        "type": "text",
        "nullable": false,
        "minLen": 1,
        "maxLen": 64
      },
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "q",
        "field": "q",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "a",
        "field": "a",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "practiced",
        "field": "practiced",
        "type": "integer",
        "nullable": false,
        "default": 0
      }
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);
