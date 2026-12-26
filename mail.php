<?php
// mail.php（エックスサーバー用 お問い合わせ送信処理）
header('Content-Type: application/json; charset=UTF-8');

// POSTリクエスト以外は拒否
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => '不正なアクセスです。']);
    exit;
}

// =========================================================
// 【要変更】ここをご自身の環境に合わせて書き換えてください
// =========================================================
// 1. お問い合わせを受信する会社のメールアドレス
$admin_email = 'mein@shinguuunsou.com';

// 2. 送信元として表示するメールアドレス（エックスサーバーで作成した独自ドメインのメール推奨）
$from_email  = 'mein@shinguuunsou.com';

// 3. 会社名・サイト名
$company_name_site = '新宮運送株式会社';
// =========================================================

// 迷惑メール対策：人には見えない入力欄に値があれば、送信せず成功したように返す
if (!empty($_POST['website'])) {
    echo json_encode(['status' => 'success']);
    exit;
}

mb_language('Japanese');
mb_internal_encoding('UTF-8');

// 入力値の受け取り（改行コード・空白の整理）
$userName    = trim($_POST['userName'] ?? '');
$userKana    = trim($_POST['userKana'] ?? '');
$companyName = trim($_POST['companyName'] ?? '');
$userEmail   = trim($_POST['userEmail'] ?? '');
$userTel     = trim($_POST['userTel'] ?? '');
$userMessage = trim($_POST['userMessage'] ?? '');

// 必須項目・メール形式チェック
if ($userName === '' || $userEmail === '' || $userMessage === '' || !filter_var($userEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => '必須項目が正しく入力されていません。']);
    exit;
}

// ヘッダーインジェクション対策（改行除去）
$safeEmail = str_replace(["\r", "\n"], '', $userEmail);
$safeName  = str_replace(["\r", "\n"], '', $userName);

// ---------------------------------------------------------
// 1. 管理者（会社）宛の通知メール
// ---------------------------------------------------------
$admin_subject = "【HPお問い合わせ】{$safeName}様よりご連絡がありました";
$admin_body = <<<EOT
ホームページのお問い合わせフォームより、以下の内容で送信がありました。

----------------------------------------
■ お名前：{$userName}（{$userKana}）
■ 貴社名・団体名：{$companyName}
■ メールアドレス：{$userEmail}
■ お電話番号：{$userTel}
■ お問い合わせ内容：
{$userMessage}
----------------------------------------
EOT;

// 管理者宛ヘッダー（返信先をお客様のメールに設定）
$admin_headers = "From: " . mb_encode_mimeheader($company_name_site) . " <{$from_email}>\r\n";
$admin_headers .= "Reply-To: {$safeEmail}\r\n";

// ---------------------------------------------------------
// 2. お客様宛の自動返信メール
// ---------------------------------------------------------
$user_subject = "【{$company_name_site}】お問い合わせを受け付けました";
$user_body = <<<EOT
{$userName} 様

この度は、{$company_name_site}へお問い合わせいただき、誠にありがとうございます。
以下の内容でお問い合わせを受け付けました。

内容を確認のうえ、担当者より折り返しご連絡いたしますので、
今しばらくお待ちくださいますようお願い申し上げます。

----------------------------------------
■ お名前：{$userName}（{$userKana}）
■ 貴社名・団体名：{$companyName}
■ メールアドレス：{$userEmail}
■ お電話番号：{$userTel}
■ お問い合わせ内容：
{$userMessage}
----------------------------------------

※本メールは送信専用アドレスより自動送信されています。
お心当たりのない場合は、大変お手数ですが破棄していただきますようお願いいたします。

========================================
{$company_name_site}
〒647-0053 和歌山県新宮市五新8番53号
TEL: 0735-21-6141
========================================
EOT;

$user_headers = "From: " . mb_encode_mimeheader($company_name_site) . " <{$from_email}>\r\n";

// メール送信実行（エックスサーバーでは第5引数 -f を付けると迷惑メール判定されにくくなります）
$params = "-f{$from_email}";
$sent_admin = mb_send_mail($admin_email, $admin_subject, $admin_body, $admin_headers, $params);
$sent_user  = mb_send_mail($safeEmail, $user_subject, $user_body, $user_headers, $params);

if ($sent_admin) {
    echo json_encode(['status' => 'success']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'メールの送信に失敗しました。']);
}