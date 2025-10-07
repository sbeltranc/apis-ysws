<script lang="ts">
    export let data: {
        rsvpAmount: number;
    };

    const jsonData = {
        ysws: {
            name: "APIs",
            status: "draft",
            description:
                "Ship a project that relies on an API, and we'll ship you credits for using it!",
        },

        rsvp: {
            status: "active",
            amount: data.rsvpAmount,
            link: "https://forms.fillout.com/t/hqK5bWxeW6us",
        },

        frequent_asked_questions: [
            {
                question: "What is this YSWS program?",
                answer: "APIs is a YSWS program that allows you to ship any project that requires paid services/APIs to work!",
            },
            {
                question: "How does it work?",
                answer: "Every hour you work on your project with hackatime, you'll earn 5 USD which you can use to buy credits or subscriptions for that service, this can be stacked!",
            },
            {
                question: "Is AI usage allowed?",
                answer: "AI usage is allowed, but projects that use AI will have higher standards for quality and hours might be modified depending on the actual work done.",
            },
        ],
    } as const;

    const jsonPretty = JSON.stringify(jsonData, null, 2);

    type Token = {
        text: string;
        type: "plain" | "key" | "string" | "number" | "boolean" | "null";
        isLink?: boolean;
    };

    function tokenize(json: string): Token[] {
        const tokens: Token[] = [];
        const re =
            /("(\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;
        let lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = re.exec(json)) !== null) {
            if (m.index > lastIndex) {
                tokens.push({
                    text: json.slice(lastIndex, m.index),
                    type: "plain",
                });
            }
            const val = m[0];
            let type: Token["type"] = "number";

            switch (val) {
                case "true":
                    type = "boolean";
                    break;
                case "false":
                    type = "boolean";
                    break;
                case "null":
                    type = "null";
                    break;
            }

            if (val.startsWith('"')) {
                type = val.endsWith(":") ? "key" : "string";
            }

            const isLink = type === "string" && /^"https?:\/\//.test(val);

            tokens.push({ text: val, type, isLink });
            lastIndex = re.lastIndex;
        }
        if (lastIndex < json.length) {
            tokens.push({ text: json.slice(lastIndex), type: "plain" });
        }
        return tokens;
    }

    const tokens = tokenize(jsonPretty);
</script>

<a
    href="https://hackclub.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Join Hack Club!"
    class="flag"
>
    <img src="/flag-orpheus-top-bw.svg" alt="Hack Club flag" />
</a>

<pre class="json-block">
<code id="json-code" class="json"
        >{#each tokens as t, i (i)}{#if t.type === "string" && t.isLink}<a
                    href={t.text.slice(1, -1)}
                    class="json-string json-link"
                    target="_blank"
                    rel="noopener noreferrer">{t.text}</a
                >{:else}<span
                    class:json-key={t.type === "key"}
                    class:json-string={t.type === "string"}
                    class:json-number={t.type === "number"}
                    class:json-boolean={t.type === "boolean"}
                    class:json-null={t.type === "null"}>{t.text}</span
                >{/if}{/each}</code
    >
</pre>

<footer>
    <p>
        a hack club YSWS program, made by <a
            href="https://hackclub.slack.com/team/U08PD2ZB3DL"
            target="_blank"
            rel="noopener noreferrer">@santiago</a
        >
    </p>
</footer>

<style>
    :global(html, body) {
        margin: 0;
        height: 100%;
        font-family:
            "Phantom Sans",
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            "Helvetica Neue",
            Arial,
            "Noto Sans",
            "Apple Color Emoji",
            "Segoe UI Emoji",
            "Segoe UI Symbol",
            sans-serif;
    }

    .json-block {
        position: fixed;
        inset: 0;
        margin: 0;
        border-radius: 0;
        background: #0b0f14;
        border: none;
        padding: 20px;
        padding-bottom: 40px;
        overflow: auto;
        box-shadow: none;
    }

    code.json {
        font-family:
            ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
            "Liberation Mono", "Courier New", monospace;
        font-size: 14px;
        line-height: 1.65;
        tab-size: 2;
        white-space: pre-wrap;
        color: #8492a6;
    }

    .json-key {
        color: #ec3750;
    }

    .json-string {
        color: #33d6a6;
    }

    .json-number {
        color: #5bc0de;
    }

    .json-boolean {
        color: #f1c40f;
    }

    .json-null {
        color: #a633d6;
    }

    .json-link {
        cursor: pointer;
        text-decoration: underline;
        transition: text-shadow 0.2s ease-in-out;
    }

    .json-link:hover {
        text-shadow: 0 0 8px #33d6a6;
    }

    .json-block::-webkit-scrollbar {
        height: 12px;
        width: 12px;
    }
    .json-block::-webkit-scrollbar-thumb {
        background: #8492a6;
        border-radius: 8px;
        border: 2px solid #0b0f14;
    }
    .json-block::-webkit-scrollbar-thumb:hover {
        background: #338eda;
    }
    .json-block::-webkit-scrollbar-corner {
        background: transparent;
    }

    .flag {
        position: fixed;
        top: 0;
        right: 12px;
        width: 150px;
        z-index: 10;
    }

    @media (max-width: 600px) {
        .json-block {
            padding: 12px;
            padding-bottom: 30px;
        }

        code.json {
            font-size: 12px;
        }

        .flag {
            width: 90px;
            left: 0;
        }

        footer {
            font-size: 10px;
            padding: 6px 0;
        }
    }

    footer {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        text-align: center;
        font-size: 12px;
        padding: 8px 0;
        color: #8492a6;
        z-index: 10;
        background-color: #0b0f14;
        background-image:
            linear-gradient(rgba(132, 146, 166, 0.2) 1px, transparent 1px),
            linear-gradient(
                to right,
                rgba(132, 146, 166, 0.2) 1px,
                transparent 1px
            );
        background-size: 20px 20px;
        background-position: -1px -1px;
        border-top: 1px solid rgba(132, 146, 166, 0.2);
    }

    footer p {
        margin: 0;
    }

    footer a {
        color: #33d6a6;
        text-decoration: none;
        transition: color 0.2s ease-in-out;
    }

    footer a:hover {
        color: #f1c40f;
        text-decoration: underline;
    }
</style>
