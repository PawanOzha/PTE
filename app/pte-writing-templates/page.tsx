import type { Metadata } from "next";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ArticleCTA } from "@/components/content/ArticleCTA";
import { BreadcrumbSchema, ArticleSchema, FaqSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PTE Writing Templates 2025: Essay & Summary Structures for 79+",
  description:
    "Copy-and-adapt PTE Academic writing templates for Write Essay and Summarise Written Text. Proven structures used by students scoring 79+ — with examples.",
  alternates: { canonical: "https://agenticpte.com/pte-writing-templates" },
  openGraph: {
    title: "PTE Writing Templates 2025: Essay & Summary for 79+",
    description: "Proven PTE essay and summary templates used by 79+ scorers — with full examples.",
    url: "https://agenticpte.com/pte-writing-templates",
  },
};

const faqs = [
  {
    question: "Does using a template hurt my PTE writing score?",
    answer:
      "No. PTE writing is AI-scored on grammar, vocabulary range, coherence, and spelling — not on originality or template use. A well-executed template that demonstrates these four criteria will consistently score higher than an unstructured essay with richer ideas.",
  },
  {
    question: "How long should a PTE essay be?",
    answer:
      "The recommended length is 200–300 words. Essays under 200 words are penalised for insufficient development. Essays over 300 words risk more grammatical errors and rarely score higher than well-structured 250-word essays.",
  },
  {
    question: "What is the difference between Write Essay and Summarise Written Text?",
    answer:
      "Write Essay requires you to write a 200–300 word argumentative or discursive essay in 20 minutes. Summarise Written Text requires you to write a single complex sentence (one sentence only) that captures the key points of a reading passage in 10 minutes.",
  },
  {
    question: "Can I use the same essay template for every question type?",
    answer:
      "No. PTE essay questions fall into three types: agree/disagree, discuss both views, and advantages/disadvantages. Each requires a slightly different structure. This guide provides templates for all three.",
  },
];

export default function PteWritingTemplatesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://agenticpte.com" },
          { name: "Guides", url: "https://agenticpte.com/pte-tips" },
          { name: "PTE Writing Templates", url: "https://agenticpte.com/pte-writing-templates" },
        ]}
      />
      <ArticleSchema
        title="PTE Writing Templates 2025: Essay & Summary Structures for 79+"
        description="Copy-and-adapt PTE Academic writing templates for Write Essay and Summarise Written Text with examples."
        url="https://agenticpte.com/pte-writing-templates"
        datePublished="2025-01-01"
        dateModified="2025-05-25"
      />
      <FaqSchema faqs={faqs} />

      <ArticleLayout
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/pte-tips" },
          { label: "PTE Writing Templates", href: "/pte-writing-templates" },
        ]}
        eyebrow="Writing Guide"
        title="PTE Writing Templates 2025: Score 79+ with These Structures"
        description="Proven essay and summary templates used by high scorers — copy, adapt, and practise until they become automatic."
        lastUpdated="May 2025"
        readTime="10 min"
        toc={[
          { id: "how-writing-scored", label: "How PTE writing is scored" },
          { id: "summarise-template", label: "Summarise Written Text template" },
          { id: "essay-agree", label: "Agree/Disagree essay template" },
          { id: "essay-discuss", label: "Discuss Both Views template" },
          { id: "essay-advantages", label: "Advantages/Disadvantages template" },
          { id: "vocabulary", label: "Vocabulary to boost your score" },
          { id: "common-errors", label: "Common writing errors" },
          { id: "faq", label: "FAQ" },
        ]}
        relatedArticles={[
          {
            title: "PTE Speaking Tips for Nepali Students",
            href: "/pte-speaking-tips-nepali-accent",
            description: "Task-by-task strategies for pronunciation and fluency.",
          },
          {
            title: "PTE Preparation in Nepal: Complete Guide",
            href: "/pte-preparation-nepal",
            description: "Test centers, fees, and the full study plan.",
          },
        ]}
      >
        <h2 id="how-writing-scored">How PTE Academic scores your writing</h2>
        <p>
          PTE writing tasks are scored entirely by AI on these criteria:
        </p>
        <table>
          <thead>
            <tr>
              <th>Criterion</th>
              <th>Write Essay</th>
              <th>Summarise Written Text</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Content / Coverage</td>
              <td>✅ Scored (max 3 pts)</td>
              <td>✅ Scored (max 2 pts)</td>
            </tr>
            <tr>
              <td>Grammar</td>
              <td>✅ Scored (max 2 pts)</td>
              <td>✅ Scored (max 2 pts)</td>
            </tr>
            <tr>
              <td>Formal vocabulary / word form</td>
              <td>✅ Scored (max 2 pts)</td>
              <td>✅ Scored (max 2 pts)</td>
            </tr>
            <tr>
              <td>Spelling</td>
              <td>✅ Scored (max 2 pts)</td>
              <td>✅ Scored (max 1 pt)</td>
            </tr>
            <tr>
              <td>Written discourse / structure</td>
              <td>✅ Scored (max 2 pts)</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
        <p>
          Templates work because they guarantee high Written Discourse scores and provide a
          reliable structure for Content. You then fill in the academic vocabulary and check
          grammar — giving you 4–5 dimensions scoring near-maximum.
        </p>

        <h2 id="summarise-template">Summarise Written Text: the one-sentence structure</h2>
        <p>
          This task requires exactly <strong>one sentence</strong> that summarises a reading
          passage. It must be a grammatically complete complex sentence. You have 10 minutes.
        </p>
        <h3>Template</h3>
        <blockquote>
          <p>
            The passage discusses [main topic], noting that [key point 1], while also highlighting
            that [key point 2], and concluding that [key conclusion or implication].
          </p>
        </blockquote>
        <h3>Example</h3>
        <p><em>Original passage topic: Urban heat islands and their effect on energy consumption</em></p>
        <blockquote>
          <p>
            The passage discusses the phenomenon of urban heat islands, noting that increased
            surface temperatures in cities result from reduced vegetation and concentrated human
            activity, while also highlighting that this leads to significantly higher energy
            consumption for cooling, and concluding that urban planning strategies incorporating
            green spaces can mitigate these effects.
          </p>
        </blockquote>
        <p>Key rules:</p>
        <ul>
          <li>One sentence only — two sentences = zero marks on form</li>
          <li>5–75 words (most high-scoring summaries are 30–55 words)</li>
          <li>Must include the main idea from the passage — do not add your own opinion</li>
          <li>Use a subordinating structure: &ldquo;noting that... while also... and concluding that...&rdquo;</li>
        </ul>

        <ArticleCTA
          title="Practice writing with AI scoring — free"
          description="Agentic PTE grades your summaries and essays against the actual PTE rubric and shows exactly which criteria to improve."
          ctaLabel="Try writing practice free →"
        />

        <h2 id="essay-agree">Agree/Disagree essay template</h2>
        <p>
          This is the most common PTE essay type. The prompt typically says: &ldquo;Some people
          believe X. To what extent do you agree or disagree?&rdquo;
        </p>
        <h3>Template (5 paragraphs, 240–270 words)</h3>
        <blockquote>
          <p>
            <strong>Introduction (35–45 words):</strong> It is argued by some that [restate topic].
            While there are merits to this perspective, I [strongly / partially] agree/disagree with
            this view, as [your position in one sentence].
          </p>
          <p>
            <strong>Body 1 — supporting your position (55–65 words):</strong> The primary reason I
            [agree/disagree] is that [main argument]. For instance, [specific example or data].
            This demonstrates that [link back to thesis].
          </p>
          <p>
            <strong>Body 2 — addressing the opposing view (55–65 words):</strong> Admittedly, some
            argue that [opposing view]. However, this perspective overlooks [counterpoint]. In
            reality, [your reasoning to refute it].
          </p>
          <p>
            <strong>Conclusion (35–45 words):</strong> In conclusion, although [acknowledge opposing
            view briefly], the evidence suggests that [your position]. Therefore, I maintain that
            [restate thesis].
          </p>
        </blockquote>

        <h2 id="essay-discuss">Discuss Both Views template</h2>
        <p>
          Prompt style: &ldquo;Some people think X. Others believe Y. Discuss both views and give
          your own opinion.&rdquo;
        </p>
        <blockquote>
          <p>
            <strong>Introduction:</strong> The question of [topic] has prompted significant debate.
            While proponents of [View A] argue [reason], others contend that [View B]. This essay
            will examine both perspectives before presenting my own view.
          </p>
          <p>
            <strong>Body 1 — View A:</strong> Those who support [View A] point out that [reason 1].
            Furthermore, [reason 2]. For example, [illustration].
          </p>
          <p>
            <strong>Body 2 — View B:</strong> Conversely, advocates of [View B] maintain that
            [reason]. This is supported by [evidence or logic].
          </p>
          <p>
            <strong>Conclusion with your opinion:</strong> Having considered both views, I believe
            that [your position] because [reason]. Ultimately, [closing thought].
          </p>
        </blockquote>

        <h2 id="essay-advantages">Advantages/Disadvantages template</h2>
        <p>
          Prompt style: &ldquo;What are the advantages and disadvantages of X?&rdquo; or
          &ldquo;Do the advantages outweigh the disadvantages?&rdquo;
        </p>
        <blockquote>
          <p>
            <strong>Introduction:</strong> [Topic] has become increasingly prevalent in modern
            society. This essay will examine the key advantages and disadvantages of this
            development.
          </p>
          <p>
            <strong>Body 1 — Advantages:</strong> The most significant benefit of [topic] is [advantage 1].
            Additionally, [advantage 2] because [reason]. These benefits are particularly evident in
            [context].
          </p>
          <p>
            <strong>Body 2 — Disadvantages:</strong> However, [topic] is not without its drawbacks.
            Most notably, [disadvantage 1]. Moreover, [disadvantage 2], which can lead to [consequence].
          </p>
          <p>
            <strong>Conclusion:</strong> In conclusion, while [topic] offers [key advantage], it
            also presents [key disadvantage]. On balance, [your view on whether advantages outweigh disadvantages].
          </p>
        </blockquote>

        <h2 id="vocabulary">Vocabulary that boosts your writing score</h2>
        <p>
          PTE AI scores vocabulary range and word form accuracy. Replace basic words with these
          academic equivalents:
        </p>
        <table>
          <thead>
            <tr>
              <th>Basic word</th>
              <th>Academic alternatives</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>show</td><td>demonstrate, illustrate, indicate, reveal</td></tr>
            <tr><td>big / large</td><td>substantial, considerable, significant</td></tr>
            <tr><td>think</td><td>argue, contend, maintain, assert</td></tr>
            <tr><td>use</td><td>utilise, employ, implement, apply</td></tr>
            <tr><td>help</td><td>facilitate, enable, support, contribute to</td></tr>
            <tr><td>problem</td><td>challenge, issue, concern, obstacle</td></tr>
            <tr><td>important</td><td>crucial, significant, vital, fundamental</td></tr>
            <tr><td>because</td><td>due to, owing to, as a result of, given that</td></tr>
            <tr><td>but</td><td>however, nevertheless, nonetheless, yet</td></tr>
            <tr><td>also</td><td>furthermore, moreover, in addition, additionally</td></tr>
          </tbody>
        </table>

        <h2 id="common-errors">Common writing errors to eliminate</h2>
        <ul>
          <li><strong>Missing articles:</strong> Nepali does not use a/an/the — PTE AI penalises every missing or wrong article. Rule: use &ldquo;the&rdquo; for specific nouns already mentioned; use &ldquo;a/an&rdquo; for first mention of countable nouns.</li>
          <li><strong>Subject-verb agreement:</strong> &ldquo;The data suggests&rdquo; (not &ldquo;suggest&rdquo;) — &ldquo;data&rdquo; is treated as singular in academic English.</li>
          <li><strong>Comma splices:</strong> Do not join two sentences with only a comma. Use a conjunction (and, but, so) or a semicolon.</li>
          <li><strong>Contractions:</strong> Never use don&apos;t, can&apos;t, it&apos;s in academic writing. Use do not, cannot, it is.</li>
          <li><strong>Writing two sentences for Summarise Written Text:</strong> This scores zero. One sentence only, no exceptions.</li>
        </ul>

        <h2 id="faq">Frequently asked questions</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3>{faq.question}</h3>
            <p>{faq.answer}</p>
          </div>
        ))}
      </ArticleLayout>
    </>
  );
}
