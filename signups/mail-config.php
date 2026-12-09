<?php
/*
 * Email login for sign-ups (used by send.php). This folder cannot be opened from the web.
 *
 * Put the password of the hello@areon.app mailbox between the quotes below,
 * save, and open https://areon.app/send.php?check=1 : "email_login" should say "works".
 *
 * When you upload a new version of the website later, do NOT replace this file,
 * or the password is gone again.
 */
return array(
    'host' => 'mail.infomaniak.com',   // Infomaniak's mail server
    'port' => 465,                     // SSL
    'user' => 'hello@areon.app',       // the mailbox that sends the sign-up emails
    'pass' => '',                      // <-- the mailbox password goes here
);
