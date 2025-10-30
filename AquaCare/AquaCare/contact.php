<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST["userName"]);
    $email = htmlspecialchars($_POST["userEmail"]);
    $service = htmlspecialchars($_POST["serviceType"]);
    $message = htmlspecialchars($_POST["userMessage"]);

    $to = "aquacarelk@gmail.com"; // Change to your email
    $subject = "AquaCare Inquiry from $name";
    $body = "Name: $name\nEmail: $email\nService: $service\nRequirement: $message";
    $headers = "From: $email";

    if (mail($to, $subject, $body, $headers)) {
        echo "<p style='color:green;font-size:1.2em;text-align:center;margin-top:40px;'>Thank you for contacting us! We will get back to you soon.</p>";
    } else {
        echo "<p style='color:red;font-size:1.2em;text-align:center;margin-top:40px;'>Sorry, there was a problem sending your message. Please try again later.</p>";
    }
} else {
    // If accessed directly, redirect to homepage
    header('Location: index.html');
    exit();
}
?> 