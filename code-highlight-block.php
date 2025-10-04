<?php
/**
 * Plugin Name: Code Highlight Block
 * Description: Блок кода с подсветкой синтаксиса и кнопкой копирования. Поддерживает переносы строк.
 * Version: 1.4
 * Author: Дмитрий Ермаков
 * Author URI: https://kolibri-art.ru
 * License: GPL-2.0+
 * Requires at least: 5.8
 * Tested up to: 6.8
 */

defined('ABSPATH') or exit;

function chb_enqueue_frontend() {
    // Подключаем Prism.js
    wp_enqueue_style('prism', 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css');
    wp_enqueue_script('prism-core', 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-core.min.js', [], null, true);
    wp_enqueue_script('prism-autoloader', 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/autoloader/prism-autoloader.min.js', ['prism-core'], null, true);

    // Кнопка копирования (с защитой от дублей)
    wp_add_inline_script('prism-core', '
        document.addEventListener("DOMContentLoaded", () => {
            document.querySelectorAll(".wp-block-chb-code-highlight").forEach(block => {
                const pre = block.querySelector("pre");
                const code = pre?.querySelector("code");
                if (!code) return;

                // Удаляем старые кнопки
                block.querySelectorAll(".copy-code-button").forEach(btn => btn.remove());

                // Оборачиваем <pre> в контейнер, если нужно
                let wrapper = pre.parentNode;
                if (!wrapper.classList.contains("code-highlight-wrapper")) {
                    wrapper = document.createElement("div");
                    wrapper.className = "code-highlight-wrapper";
                    wrapper.style.cssText = "position:relative; margin:1.5em 0;";
                    pre.parentNode.insertBefore(wrapper, pre);
                    wrapper.appendChild(pre);
                }

                // Создаём кнопку
                const btn = document.createElement("button");
                btn.className = "copy-code-button";
                btn.textContent = "Копировать";
                btn.style.cssText = `
                    position: absolute; top: 8px; right: 8px; z-index: 10;
                    background: #2c3e50; color: white; border: none; padding: 4px 10px;
                    border-radius: 4px; font-size: 12px; cursor: pointer;
                    font-family: -apple-system, BlinkMacSystemFont, sans-serif;
                `;
                wrapper.appendChild(btn);

                // Обработчик копирования
                btn.onclick = () => {
                    navigator.clipboard.writeText(code.textContent).then(() => {
                        const orig = btn.textContent;
                        btn.textContent = "Скопировано!";
                        setTimeout(() => btn.textContent = orig, 2000);
                    }).catch(err => {
                        console.warn("Не удалось скопировать:", err);
                    });
                };
            });
        });
    ');
}
add_action('wp_enqueue_scripts', 'chb_enqueue_frontend');

function chb_register_block() {
    register_block_type(__DIR__ . '/block.json');
}
add_action('init', 'chb_register_block');