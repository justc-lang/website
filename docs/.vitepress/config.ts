import { defineConfig } from 'vitepress';
import { transformerTwoslash } from '@shikijs/vitepress-twoslash';
import { withMermaid } from "vitepress-plugin-mermaid";
import justc from './justc';
import justo from './justo';

export default withMermaid(defineConfig({
    title: 'JUSTC',
    description: 'A powerful scripting language designed for automation.',
    themeConfig: {
        search: {
            provider: 'local',
            options: {
                locales: {
                    ru: {
                        translations: {
                            button: {
                                buttonText: 'Поиск',
                                buttonAriaLabel: 'Поиск',
                            },
                            modal: {
                                backButtonTitle: 'Закрыть',
                                displayDetails: 'Подробнее',
                                resetButtonTitle: 'Очистить',
                                noResultsText: 'Ничего не найдено.',
                                footer: {
                                    selectText: 'выбрать',
                                    selectKeyAriaLabel: 'Клавиша Enter',
                                    navigateText: 'перейти',
                                    navigateUpKeyAriaLabel: 'Стрелка вверх',
                                    navigateDownKeyAriaLabel: 'Стрелка вниз',
                                    closeText: 'закрыть',
                                    closeKeyAriaLabel: 'Клавиша Esc'
                                }
                            }
                        },
                    }
                }
            }
        },
        logoLink: {
            link: 'https://justc.is-a.dev/',
            target: '_self'
        }
    },
    base: '/docs/',
    locales: {
        root: {
            label: 'English',
            lang: 'en',
            themeConfig: {
                nav: [],
                sidebar: [
                    {
                        text: 'Documentation',
                        link: '/'
                    },
                    {
                        text: 'Terminology',
                        link: '/',
                        base: '/terminology',
                        collapsed: true,
                        items: [
                            {
                                text: 'Semi-Bytecode',
                                link: '/semi-bytecode'
                            }
                        ]
                    }
                ]
            }
        },
        ru: {
            label: 'Русский',
            lang: 'ru',
            link: '/ru/',
            description: 'Мощный скриптовый язык программирования, разработанный для автоматизации.',
            themeConfig: {
                nav: [],
                sidebar: [
                    {
                        text: 'Документация',
                        link: '/ru/'
                    },
                    {
                        text: 'Терминология',
                        link: '/',
                        base: '/ru/terminology',
                        collapsed: true,
                        items: [
                            {
                                text: 'Квазибайткод',
                                link: '/semi-bytecode'
                            }
                        ]
                    }
                ],
                lastUpdated: {
                    text: 'Изменено'
                }
            }
        }
    },
    head: [
        ['link',{rel: 'preconnect', href: 'https://fonts.googleapis.com'}],
        ['link',{rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin:''}],
        ['link',{rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Lexend+Zetta:wght@100..900&family=Rubik+Mono+One&family=Rubik:ital,wght@0,300..900;1,300..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap'}],

        ['link',{rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png'}],
        ['link',{rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png'}],
        ['link',{rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png'}],
        ['link',{rel: 'manifest', href: '/manifest.json'}],

        ['meta',{name: 'theme-color', content: '#6e3bf3'}]
    ],
    lastUpdated: true,
    markdown: {
        languages: [
            justc,
            justo
        ],
        codeTransformers: [
            /* @ts-ignore */
            transformerTwoslash()
        ],
    },
    mermaid: {
        themeVariables: {
            fontFamily: "'Source Code Pro', monospace",
        },
        flowchart: {
            wrappingWidth: 1000,
        },
    },
    cleanUrls: true,
    ignoreDeadLinks: true
}));
