# Welfare Notify System

このプロジェクトは、マイナポータルなどの行政情報基盤と連携し、
福祉支援の対象となった市民に自動で通知を送信することを目的とした試作システムです。
行政DXとアクセシビリティ強化を両立し、誰もが公平に情報へアクセスできる社会を目指します。

## 機能概要
- 福祉基準該当時の自動通知（登録者のみ対象）
- マイナポータルAPI等との将来的な連携を想定
- 高齢者・障害者に配慮したUI設計（音声読み上げ・ダークモード・縦書き切替）

## UI特徴
- ダークモード切替（OS設定または手動）
- 音声読み上げ（Web Speech API）
- 縦書き表示（日本語通知向け）
- シンプルで大きなボタン配置

## 開発環境
- Frontend: HTML / CSS / JavaScript  
- Backend: Python (FastAPI)  
- API仕様: OpenAPI（YAML形式）

## 実行方法
```bash
cd backend
uvicorn main:app --reload
```
ブラウザで `http://localhost:8000` にアクセス。

## ライセンス
このソフトウェアは MIT License の下で公開されています。
