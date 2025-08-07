<?php
// Настройки бота
$token = "7630676859:AAFd-XNGwguAUHTusnURt3IEMUZlCYaygvw";
$chat_id = "2039389573";

// Получаем данные формы
$name = htmlspecialchars($_POST['name']);
$phone = htmlspecialchars($_POST['phone']);
$message = htmlspecialchars($_POST['message']);

$text = "📬 Новое сообщение с сайта:\n\n" .
        "👤 Имя: $name\n" .
        "📞 Телефон: $phone\n" .
        "💬 Сообщение: $message";

// Формируем URL запроса
$url = "https://api.telegram.org/bot$token/sendMessage";

// Подготовка данных
$data = [
    'chat_id' => $chat_id,
    'text'    => $text
];

// Инициализация cURL
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $data);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

// Отправка запроса
$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Проверка успешности
if ($http_code == 200) {
    echo "Спасибо! Мы свяжемся с вами в ближайшее время.";
} else {
    echo "Произошла ошибка. Попробуйте ещё раз.";
}
?>