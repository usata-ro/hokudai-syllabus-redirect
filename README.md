# 北大シラバスリダイレクト (Hokudai Syllabus Redirect)

北海道大学の旧形式シラバスURLを、最新の学務システム対応URLへ一瞬で変換するためのWebツールです。

## 概要

北大の学務システム仕様変更により、以前のシラバスリンクが正しく機能しないケースがあります。本ツールは、URLパラメータを解析し、正しい新システムURLへ自動的にリダイレクト（または提示）することで、学生のアクセスをサポートします。

## 機能

* **URL変換**: 旧形式シラバスURLを最新の学務システム用URLへ変換
* **レスポンシブ対応**: PC・スマートフォン両対応のクリーンなUI
* **利便性**: 変換後、ワンクリックで新シラバスへ遷移可能

## 開発環境

本プロジェクトは以下の技術スタックで構築されています。

* React (v19)
* Vite (v8)
* Tailwind CSS (v4)

## 開発への参加 (Contributing)

北大生や関係者による機能改善を歓迎します。以下の手順でローカル環境を構築できます。

1. **リポジトリをクローン:**
   ```bash
   git clone [https://github.com/usata-ro/hokudai-syllabus-redirect.git](https://github.com/usata-ro/hokudai-syllabus-redirect.git)

2. **依存パッケージのインストール:**

   ```bash
   npm install
   
3. **開発サーバーの起動:**

   ```bash
   npm run dev

バグ報告やプルリクエストはGitHubのIssueまたはPRにて受け付けています。

## ライセンス
本プロジェクトは MIT License の下で公開されています。

## React + Viteについて
This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

@vitejs/plugin-react uses Oxc

@vitejs/plugin-react-swc uses SWC

React Compiler
The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see this documentation.

Expanding the ESLint configuration
If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the TS template for information on how to integrate TypeScript and typescript-eslint in your project.
