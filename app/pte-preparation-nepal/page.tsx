import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/content/ArticleLayout";
import { ArticleCTA } from "@/components/content/ArticleCTA";
import { BreadcrumbSchema, ArticleSchema, FaqSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "PTE Preparation in Nepal: Complete 2025 Guide for Nepali Students",
  description:
    "Complete guide to PTE Academic preparation in Nepal — test centers, fees, common mistakes Nepali students make, and a 30/60/90-day study plan to hit 65+ or 79+.",
  alternates: { canonical: "https://agenticpte.com/pte-preparation-nepal" },
  openGraph: {
    title: "PTE Preparation in Nepal: Complete 2025 Guide",
    description:
      "Test centers, fees, common mistakes, and a proven study plan for Nepali students targeting PTE 65+ or 79+.",
    url: "https://agenticpte.com/pte-preparation-nepal",
  },
};

const faqs = [
  {
    question: "Is PTE available in Nepal?",
    answer:
      "Yes. Pearson PTE Academic is available at approved test centers in Kathmandu. You can book through the official Pearson website (pearsonpte.com).",
  },
  {
    question: "How much does PTE cost in Nepal?",
    answer:
      "The PTE Academic exam fee in Nepal is approximately NPR 26,000–35,000 (check the Pearson website for the current price in your currency). Rescheduling fees apply if you change your date within 14 days.",
  },
  {
    question: "What PTE score do I need for Australian PR?",
    answer:
      "For the majority of Australian skilled migration visas, you need PTE 65 for standard proficiency and PTE 79 for the extra migration points that boost your invitation chance significantly.",
  },
  {
    question: "How long does PTE preparation take for Nepali students?",
    answer:
      "Most Nepali students need 4–12 weeks depending on their current English level. Students with a strong academic English background can achieve 65+ in 4–6 weeks. Reaching 79+ typically requires 8–12 weeks of focused daily practice.",
  },
  {
    question: "Is PTE or IELTS better for Nepali students?",
    answer:
      "PTE is generally preferred by Nepali students applying for Australian PR because results arrive in 5 business days (vs. 13 for IELTS) and the speaking test is AI-scored — removing examiner anxiety. See our full PTE vs IELTS Nepal comparison guide for details.",
  },
];

export default function PtePreparationNepalPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://agenticpte.com" },
          { name: "Guides", url: "https://agenticpte.com/pte-tips" },
          { name: "PTE Preparation in Nepal", url: "https://agenticpte.com/pte-preparation-nepal" },
        ]}
      />
      <ArticleSchema
        title="PTE Preparation in Nepal: Complete 2025 Guide for Nepali Students"
        description="Complete guide to PTE Academic preparation in Nepal — test centers, fees, common mistakes, and a 30/60/90-day study plan."
        url="https://agenticpte.com/pte-preparation-nepal"
        datePublished="2025-01-01"
        dateModified="2025-05-25"
      />
      <FaqSchema faqs={faqs} />

      <ArticleLayout
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/pte-tips" },
          { label: "PTE Preparation in Nepal", href: "/pte-preparation-nepal" },
        ]}
        eyebrow="Nepal Guide"
        title="PTE Preparation in Nepal: Complete 2025 Guide"
        description="Everything a Nepali student needs to know — test centers, costs, the mistakes that kill scores, and a clear study plan to hit 65+ or 79+."
        lastUpdated="May 2025"
        readTime="9 min"
        toc={[
          { id: "what-is-pte", label: "What is PTE Academic?" },
          { id: "why-pte-nepal", label: "Why Nepali students choose PTE" },
          { id: "test-centers", label: "Test centers in Nepal" },
          { id: "fees", label: "Exam fees & costs" },
          { id: "score-targets", label: "Score targets explained" },
          { id: "common-mistakes", label: "Common mistakes Nepali students make" },
          { id: "study-plan", label: "30 / 60 / 90-day study plan" },
          { id: "resources", label: "Best preparation resources" },
          { id: "faq", label: "FAQ" },
        ]}
        relatedArticles={[
          {
            title: "PTE vs IELTS for Nepal: Which Should You Choose?",
            href: "/pte-vs-ielts-nepal",
            description: "Full cost, difficulty, and acceptance comparison for Nepali students.",
          },
          {
            title: "PTE Speaking Tips for Nepali Accent",
            href: "/pte-speaking-tips-nepali-accent",
            description: "How to handle pronunciation, fluency, and pacing in the speaking section.",
          },
          {
            title: "PTE Writing Templates for 79+",
            href: "/pte-writing-templates",
            description: "Copy-and-adapt essay and summary templates used by high scorers.",
          },
        ]}
      >
        <h2 id="what-is-pte">What is PTE Academic?</h2>
        <p>
          PTE Academic (Pearson Test of English Academic) is a computer-based English proficiency
          exam accepted by over 3,000 universities, colleges, and government immigration
          authorities worldwide — including Australia&apos;s Department of Home Affairs, the UK
          Home Office, and New Zealand Immigration.
        </p>
        <p>
          The test is entirely computer-based and AI-scored. You speak into a microphone, type
          your responses, and receive results within <strong>5 business days</strong>. There is no
          human examiner involved — which removes the subjectivity (and anxiety) of a face-to-face
          speaking interview.
        </p>
        <p>
          The exam is 3 hours long and tests four skills: <strong>Speaking, Writing, Reading,
          and Listening</strong>. Speaking and Writing are tested together in the first section.
        </p>

        <h2 id="why-pte-nepal">Why Nepali students choose PTE over IELTS</h2>
        <p>
          Most Nepali students taking English proficiency tests are doing so for one of three
          reasons: Australian skilled migration (PR), a UK Skilled Worker or Student visa, or
          university admission. PTE has become the dominant choice for the Australian PR pathway
          for several reasons:
        </p>
        <ul>
          <li><strong>Faster results:</strong> 5 business days vs. 13 days for IELTS</li>
          <li><strong>AI scoring:</strong> No examiner bias — your score is consistent every time</li>
          <li><strong>Unlimited retakes:</strong> You can rebook immediately after a failed attempt</li>
          <li><strong>Online booking:</strong> Straightforward through the Pearson website</li>
          <li><strong>Accepted for Australian PR:</strong> Department of Home Affairs accepts PTE scores directly</li>
        </ul>
        <p>
          The main trade-off is that PTE speaking tasks are strictly timed with no examiner
          interaction — which requires specific preparation. This guide covers exactly that.
        </p>

        <h2 id="test-centers">PTE test centers in Nepal</h2>
        <p>
          PTE Academic test centers in Nepal are located primarily in <strong>Kathmandu</strong>.
          Seats fill up quickly, especially before Australian PR submission deadlines
          (typically February–March and August–September). Book at least 4–6 weeks in advance.
        </p>
        <p>
          To find the current list of approved test centers and available seats:
        </p>
        <ol>
          <li>Go to <strong>pearsonpte.com</strong></li>
          <li>Click &ldquo;Book a test&rdquo;</li>
          <li>Select Nepal as your country</li>
          <li>Choose Kathmandu from the test center list</li>
        </ol>
        <p>
          You will need a valid passport (not a citizenship card) to register and sit the exam.
          Your passport name must match exactly what you enter during registration.
        </p>

        <h2 id="fees">PTE exam fees and total preparation cost</h2>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Estimated cost (NPR)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>PTE Academic exam fee</td>
              <td>NPR 26,000 – 35,000</td>
            </tr>
            <tr>
              <td>Rescheduling fee (within 14 days)</td>
              <td>NPR 6,000 – 8,000</td>
            </tr>
            <tr>
              <td>Preparation course (coaching center)</td>
              <td>NPR 8,000 – 20,000</td>
            </tr>
            <tr>
              <td>AI-based preparation platform (Agentic PTE)</td>
              <td>Free – NPR 6,500</td>
            </tr>
          </tbody>
        </table>
        <p>
          The exam fee is set by Pearson and changes periodically. Always verify the current fee
          on the official Pearson PTE website before budgeting.
        </p>

        <h2 id="score-targets">PTE score targets explained</h2>
        <p>
          PTE scores range from 10 to 90. Here are the most common targets for Nepali students:
        </p>
        <table>
          <thead>
            <tr>
              <th>Score</th>
              <th>Purpose</th>
              <th>Equivalent IELTS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>50+</strong></td>
              <td>Some Australian vocational courses, NZ study visas</td>
              <td>~5.5</td>
            </tr>
            <tr>
              <td><strong>65+</strong></td>
              <td>Australian skilled migration (standard), most UK visas</td>
              <td>~6.0</td>
            </tr>
            <tr>
              <td><strong>79+</strong></td>
              <td>Australian PR extra points (5 points), UK highly qualified routes</td>
              <td>~7.0</td>
            </tr>
            <tr>
              <td><strong>90</strong></td>
              <td>Maximum score — very rarely required</td>
              <td>~9.0</td>
            </tr>
          </tbody>
        </table>
        <p>
          For the Australian General Skilled Migration (GSM) points system, achieving 79+ in PTE
          earns you <strong>20 extra points</strong> compared to 65+, which can be the difference
          between receiving an invitation or waiting years in the pool.
        </p>

        <h2 id="common-mistakes">Common mistakes Nepali students make in PTE</h2>
        <p>
          After reviewing preparation patterns from hundreds of Nepali students, these are the
          recurring issues that cause students to score 10–15 points below their potential:
        </p>

        <h3>1. Pausing too long in the Speaking section</h3>
        <p>
          The PTE AI scorer penalises hesitation and long pauses. Nepali students often pause to
          translate mentally from Nepali to English. The fix is to practice speaking in English
          for at least 30 minutes daily — not just during exam practice, but in everyday
          conversation.
        </p>

        <h3>2. Ignoring the &ldquo;Repeat Sentence&rdquo; task</h3>
        <p>
          Repeat Sentence contributes to both Speaking and Listening scores. Most students
          underestimate it. You must repeat the sentence word-for-word — not paraphrase. Practise
          with Agentic PTE&apos;s repeat-sentence drills to train your short-term audio memory.
        </p>

        <h3>3. Writing essays without a template</h3>
        <p>
          PTE essays are scored by AI on grammar, vocabulary, coherence, and structure. A clear
          5-paragraph template (introduction → body 1 → body 2 → conclusion) scores consistently
          higher than free-form writing, even if the free-form essay has richer ideas.
        </p>

        <h3>4. Skipping the Summarise Written Text task</h3>
        <p>
          This task requires you to write a single sentence that summarises a passage. Many
          students write multiple sentences or write only a fragment. A proper academic
          complex sentence (Subject + verb + supporting clause) is all you need. See our{" "}
          <Link href="/pte-writing-templates">PTE writing templates guide</Link> for examples.
        </p>

        <h3>5. Not practising under timed conditions</h3>
        <p>
          The PTE is strictly timed. Students who prepare only with untimed practice are shocked by
          the pace on exam day. Always practise with a timer from week one.
        </p>

        <ArticleCTA
          title="Fix these mistakes with AI feedback — free"
          description="Agentic PTE flags speaking hesitation, writing structure errors, and listening gaps in real time so you correct them before exam day."
          ctaLabel="Start free session →"
        />

        <h2 id="study-plan">Study plan for Nepali students</h2>

        <h3>30-day plan (targeting 65+)</h3>
        <p>
          This plan assumes 1.5–2 hours of focused study per day. Suitable for students with
          strong academic English background.
        </p>
        <ul>
          <li><strong>Week 1:</strong> Diagnostic mock test → identify weak skills → Speaking drills daily</li>
          <li><strong>Week 2:</strong> Writing templates (essay + summarise) → full writing practice sets</li>
          <li><strong>Week 3:</strong> Reading strategies (skimming, fill-in-blanks) → Listening note-taking</li>
          <li><strong>Week 4:</strong> Two full mock tests → review weak areas → final mock test</li>
        </ul>

        <h3>60-day plan (targeting 65–72)</h3>
        <p>
          1–1.5 hours per day. Good for students who work or study full time.
        </p>
        <ul>
          <li><strong>Weeks 1–2:</strong> Diagnostic + skill fundamentals (one skill per day, rotating)</li>
          <li><strong>Weeks 3–4:</strong> Speaking fluency sprint + writing template practice</li>
          <li><strong>Weeks 5–6:</strong> Full mock tests every 5 days + targeted weak-skill drills</li>
          <li><strong>Week 7–8:</strong> Three full mocks + final review of flagged errors</li>
        </ul>

        <h3>90-day plan (targeting 79+)</h3>
        <p>
          This is the plan for students serious about the Australian PR extra points. 2+ hours
          daily, structured around skill sprints.
        </p>
        <ul>
          <li><strong>Month 1:</strong> Diagnostic + all four skill fundamentals + daily speaking habit (30 min)</li>
          <li><strong>Month 2:</strong> Skill sprints (2 weeks on your 2 weakest skills) + mock test every week</li>
          <li><strong>Month 3:</strong> Full mock every 4 days + score analysis + daily AI coaching sessions</li>
        </ul>

        <h2 id="resources">Best preparation resources for Nepali students</h2>
        <p>
          Not all resources are equally useful. Here is what actually helps:
        </p>
        <table>
          <thead>
            <tr>
              <th>Resource</th>
              <th>Best for</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Agentic PTE</strong> (this platform)</td>
              <td>AI speaking feedback, mock tests, personal plan</td>
              <td>Free – paid</td>
            </tr>
            <tr>
              <td>Pearson Official Practice Tests</td>
              <td>Familiarising with exam interface and question types</td>
              <td>Free (2 scored tests)</td>
            </tr>
            <tr>
              <td>E2Language YouTube Channel</td>
              <td>Task-by-task walkthroughs and strategy videos</td>
              <td>Free</td>
            </tr>
            <tr>
              <td>PTE Magic (PTEHUB)</td>
              <td>Large question banks for Reading &amp; Listening</td>
              <td>Paid subscription</td>
            </tr>
          </tbody>
        </table>
        <p>
          The most efficient preparation combines official Pearson materials (to understand
          scoring) with AI-powered practice (to get feedback on your speaking and writing in real
          time). Static question banks help volume but won&apos;t tell you <em>why</em> you lost
          marks.
        </p>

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
