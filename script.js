const questions = [
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q1",
        text: "Which hypothesis always contains a statement of equality (=, ≤, or ≥) and represents the status quo or no change?",
        options: ["Alternative Hypothesis", "Null Hypothesis", "Research Hypothesis", "Statistical Variable"],
        answer: 1,
        explain: "The Null Hypothesis (H₀) is the benchmark model that asserts no change, anomaly, or shift has taken place. It always contains the condition of equality."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q2",
        text: "In a judicial system analogy, the condition of 'finding the defendant guilty' corresponds to which statistical outcome?",
        options: ["Failing to reject the null hypothesis", "Proving the null hypothesis is true", "Rejecting the null hypothesis", "Modifying the alternative hypothesis"],
        answer: 2,
        explain: "Finding a defendant guilty means the prosecution met the burden of proof to break the presumption of innocence. This maps directly to Rejecting the Null Hypothesis."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q3",
        text: "What does alpha (α) represent in hypothesis testing?",
        options: ["The probability of making a Type I error", "The probability of making a Type II error", "The power of the statistical test", "The confidence level of the sample mean"],
        answer: 0,
        explain: "Alpha (α) defines the threshold risk of a Type I error: rejecting the baseline null statement when it was actually completely accurate."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q4",
        text: "Which of the following is considered a Type I error?",
        options: ["Rejecting a false null hypothesis", "Rejecting a true null hypothesis", "Failing to reject a true null hypothesis", "Failing to reject a false null hypothesis"],
        answer: 1,
        explain: "A Type I error occurs when you falsely reject the null hypothesis when it was true (analogous to convicting an innocent person)."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q5",
        text: "When the alternative hypothesis (H_a) uses a 'not equal to' (≠) sign, what kind of test is being conducted?",
        options: ["Left-tailed test", "Right-tailed test", "Directional test", "Two-tailed test"],
        answer: 3,
        explain: "The 'not equal to' (≠) operator checks for shifts in either direction away from the benchmark mean, requiring a non-directional two-tailed layout."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q6",
        text: "If a researcher wants to prove that an advertising campaign increased market share above 60%, how should the alternative hypothesis (H_a) be written?",
        options: ["H_a: μ = 0.60", "H_a: μ < 0.60", "H_a: μ > 0.60", "H_a: μ ≠ 0.60"],
        answer: 2,
        explain: "To demonstrate an increase or growth past a specific parameter threshold, use the directional strictly greater than (>) operator."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q7",
        text: "Under what condition must you choose a Student's t-test over a z-test when testing a population mean?",
        options: ["When the sample size is greater than 30", "When the population standard deviation (σ) is unknown", "When the population mean (μ) is zero", "When the population standard deviation (σ) is known"],
        answer: 1,
        explain: "When the true population variance/standard deviation (σ) is unknown, you must rely on the sample standard deviation (s) instead, which requires the Student's t distribution."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q8",
        text: "What parameter is required to find critical values in a t-table that is not needed for a standard normal z-table?",
        options: ["Stated alpha (α)", "Stated sample mean (x̄)", "Degrees of freedom (df)", "Hypothesized mean (μ)"],
        answer: 2,
        explain: "Degrees of freedom (df = n - 1) determine the precise shape of the t-distribution curve, as the tails shrink or widen depending on sample capacity."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q9",
        text: "If a sample size is n = 25 and you are performing a single-population t-test, what are the degrees of freedom (df)?",
        options: ["25", "26", "24", "50"],
        answer: 2,
        explain: "Degrees of freedom for a single-sample test of means is computed as df = n - 1. For n = 25, df = 25 - 1 = 24."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q10",
        text: "The region under the sampling distribution curve that contains values unlikely to occur if the null hypothesis is true is called the:",
        options: ["Non-rejection region", "Rejection region (or critical region)", "Confidence interval", "Region of acceptance"],
        answer: 1,
        explain: "The rejection or critical region contains the extreme tail spaces. Landing here indicates that the sample result is highly improbable under H₀, justifying rejection."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q11",
        text: "If you fail to reject the null hypothesis, what is your final managerial conclusion?",
        options: ["Conclude that a significant change has occurred.", "Maintain the status quo because evidence is insufficient to prove a change.", "Throw out the data and re-sample.", "Permanently accept the null hypothesis as absolute truth."],
        answer: 1,
        explain: "Failing to reject H₀ means your data does not provide sufficient evidence to challenge the status quo. You simply maintain current operations."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q12",
        text: "Which of the following describes the p-value decision rule?",
        options: ["Reject H₀ if p-value > α", "Reject H₀ if p-value < α", "Fail to reject H₀ if p-value = α", "Reject H_a if p-value < α"],
        answer: 1,
        explain: "If the p-value is lower than your significance level (α), the sample data is highly anomalous under H₀. Hence: 'If the p is low, H₀ must go.'"
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q13",
        text: "In an 8-step business research approach to hypothesis testing, what is the very last step?",
        options: ["Establish the decision rule", "Reach a statistical conclusion", "Analyze the data", "Make a business or managerial decision"],
        answer: 3,
        explain: "Step 8 transforms mathematical statements into a concrete real-world decision (e.g., stopping a machine or restructuring a route schedule)."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q14",
        text: "What happens to the area of the rejection region in each tail of a two-tailed test if total α = 0.05?",
        options: ["It remains 0.05 in each tail", "It becomes 0.10 in each tail", "It is divided by two to become 0.025 in each tail", "It becomes 0.005 in each tail"],
        answer: 2,
        explain: "In a non-directional two-tailed evaluation, the total risk α must be split uniformly across both extreme margins, allocating α/2 = 0.025 to each tail."
    },
    {
        type: "mc",
        meta: "Part 1: Concepts & Definitions — Q15",
        text: "A standard normal distribution (z-distribution) always has a mean (μ) and standard deviation (σ) equal to:",
        options: ["μ = 1, σ = 0", "μ = 0, σ = 1", "μ = 50, σ = 5", "It changes with sample size"],
        answer: 1,
        explain: "By mathematical definition, a standard normalized variable (z) scales data to a standardized distribution where center μ = 0 and spread σ = 1."
    },
    {
        type: "sa",
        meta: "Part 2: Formulas & Structural Identification — Q16",
        text: "Identify the missing parameter symbol in the manual z-test formula: z = (x̄ - μ) / (? / √n)",
        correctKeywords: ["σ", "sigma", "population standard deviation"],
        explain: "The denominator of the z-test tracks the standard error utilizing the exact known population standard deviation (σ)."
    },
    {
        type: "sa",
        meta: "Part 2: Formulas & Structural Identification — Q17",
        text: "Identify the missing parameter symbol in the manual t-test formula: t = (x̄ - μ) / (? / √n)",
        correctKeywords: ["s", "sample standard deviation"],
        explain: "When σ is unknown, we substitute the sample standard deviation (s) into the standard error denominator calculation."
    },
    {
        type: "sa",
        meta: "Part 2: Formulas & Structural Identification — Q18",
        text: "State whether a z-test or t-test is appropriate: Testing a population mean where n = 15, the distribution is normal, and the population standard deviation (σ) is 4.5.",
        correctKeywords: ["z-test", "z test", "z"],
        explain: "Because the true population standard deviation (σ) is explicitly specified as known (4.5), a z-test must be deployed regardless of sample size."
    },
    {
        type: "sa",
        meta: "Part 2: Formulas & Structural Identification — Q19",
        text: "State whether a z-test or t-test is appropriate: Testing a population mean where n = 45, and you only know the sample standard deviation (s = 12.2).",
        correctKeywords: ["t-test", "t test", "t"],
        explain: "Since the population variance is unknown and we are forced to estimate using the sample standard deviation (s), a t-test is required."
    },
    {
        type: "sa",
        meta: "Part 2: Formulas & Structural Identification — Q20",
        text: "Given a two-tailed z-test with α = 0.05, state the positive critical value threshold to two decimal places (z_crit).",
        correctKeywords: ["1.96", "+1.96", "1.96 or -1.96"],
        explain: "Splitting α = 0.05 leaves an area of 0.025 in the upper tail. The corresponding boundary line value is exactly 1.96."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario A — Q21",
        text: "Scenario A: A supervisor checks if a machine correctly dispenses 80 oz of flour per package. He suspects it is out of adjustment (too high or too low). Set α = 0.05. Choose the correct alternative hypothesis statement:",
        options: ["H_a: μ > 80", "H_a: μ < 80", "H_a: μ ≠ 80", "H_a: μ = 80"],
        answer: 2,
        explain: "The phrase 'out of adjustment' suggests checking for deviations in either direction, which means a non-directional alternative hypothesis (μ ≠ 80)."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario A — Q22",
        text: "Scenario A Continued: The critical boundaries are t_crit = ±2.064. His manual calculator steps show an observed test statistic of t = 2.45. Does this sit inside the rejection or non-rejection zone?",
        options: ["Rejection region", "Non-rejection region"],
        answer: 0,
        explain: "Because the computed value t = 2.45 exceeds the upper critical boundary line cutoff of 2.064, it falls into the upper rejection region."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario A — Q23",
        text: "Scenario A Continued: Given that the computed statistic t = 2.45 falls past the critical cutoff value boundary, what is the step-7 statistical conclusion?",
        options: ["Fail to reject the null hypothesis", "Reject the alternative hypothesis", "Reject the null hypothesis", "Accept the alternative as absolute certainty"],
        answer: 2,
        explain: "When a test statistic lands within the critical region, you reject the null hypothesis (H₀)."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario A — Q24",
        text: "Scenario A Continued: What is the final step-8 practical business decision for the plant operations team?",
        options: ["Keep operating normally; the variance is random variation.", "Halt production immediately; the machine is out of control metrics.", "Increase α to 0.10 to re-test.", "Conclude that more flour is always better for the consumer."],
        answer: 1,
        explain: "Rejecting the null means you have statistical proof that the machine is out of alignment. You must halt operations and recalibrate."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario B (Jamovi Output) — Q25",
        text: "Scenario B: An auditor checks a transport route that historically takes an average of 45 minutes. He believes a new bypass road has decreased travel times. Select the correct alternative hypothesis (H_a):",
        options: ["H_a: μ > 45", "H_a: μ < 45", "H_a: μ ≠ 45", "H_a: μ = 45"],
        answer: 1,
        explain: "The word 'decreased' dictates a directional alternative hypothesis focused on a lower mean limit (μ < 45)."
    },
    {
        type: "table_mc",
        meta: "Part 3: Scenario B — Q26",
        text: "Review the Jamovi software table displayed below. Identify the degrees of freedom (df) from the output data structure.",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Time Student's t</td><td>-2.15</td><td>18.0</td><td class="highlight-p">0.023</td></tr></tbody>`,
        options: ["-2.15", "45", "18.0", "0.023"],
        answer: 2,
        explain: "The 'df' column in the Jamovi output contains the value 18.0, indicating a sample size of n = 19 was evaluated."
    },
    {
        type: "table_mc",
        meta: "Part 3: Scenario B — Q27",
        text: "Compare the p-value in the table below to your designated alpha parameter scale (α = 0.05). Select the correct inequality condition statement.",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Time Student's t</td><td>-2.15</td><td>18.0</td><td class="highlight-p">0.023</td></tr></tbody>`,
        options: ["p-value (0.023) > 0.05", "p-value (0.023) < 0.05", "p-value (0.023) = 0.05"],
        answer: 1,
        explain: "The p-value is 0.023, which is less than the significance level of 0.05 (0.023 < 0.05)."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario B — Q28",
        text: "Based on the p-value condition evaluated in the previous question (0.023 < 0.05), state the step-7 statistical conclusion.",
        options: ["Fail to reject H₀", "Reject H₀", "Accept H₀ as verified truth", "Retain the original baseline unchanged"],
        answer: 1,
        explain: "Because the p-value is less than α (0.023 < 0.05), you reject the null hypothesis."
    },
    {
        type: "mc",
        meta: "Part 3: Scenario B — Q29",
        text: "What is the final step-8 business implication regarding the transport route project? Did the bypass road work?",
        options: ["No, there is no change in travel times.", "Yes, there is statistical proof that the bypass road significantly reduced route travel time.", "The test is inconclusive; you must re-run with a z-test.", "Travel times actually increased."],
        answer: 1,
        explain: "Rejecting the null hypothesis supports the alternative hypothesis, confirming that the bypass road significantly reduced travel times."
    },
    {
        type: "mc",
        meta: "Part 3: Final Review — Q30",
        text: "If a statistical test results in a calculated p-value of 0.311 with an alpha level set at 0.05, outline the required step-7 statistical conclusion.",
        options: ["Reject H₀ because the risk profile shifted.", "Fail to reject H₀ because the p-value exceeds α.", "Accept H_a because the variance is high.", "Change alpha to 0.50 to make it pass."],
        answer: 1,
        explain: "Since 0.311 is greater than 0.05, the data is consistent with normal random variation. You fail to reject the null hypothesis."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q31",
        text: "What type of error is committed when a researcher fails to reject a false null hypothesis?",
        options: ["Type I Error", "Type II Error", "Standard Error", "Sampling Error"],
        answer: 1,
        explain: "Failing to reject a false null hypothesis is defined as a Type II error (beta risk)."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q32",
        text: "If we decrease the level of significance (α) from 0.05 to 0.01, what happens to the probability of committing a Type I error?",
        options: ["It increases.", "It decreases.", "It remains unchanged.", "It drops to zero instantly."],
        answer: 1,
        explain: "Alpha is exactly the probability of a Type I error. Lowering alpha directly decreases this probability."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q33",
        text: "For a fixed sample size, decreasing alpha (α) typically causes the probability of a Type II error (β) to:",
        options: ["Decrease", "Increase", "Stay exactly the same", "Become unpredictable"],
        answer: 1,
        explain: "Alpha and beta have an inverse relationship for a fixed sample size. Reducing alpha widens the non-rejection region, increasing beta."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q34",
        text: "Which value is specified in the null hypothesis statement?",
        options: ["The sample statistic x̄", "The true unknown population parameter μ", "The critical value cutoff", "The calculated standard error"],
        answer: 1,
        explain: "Hypothesis statements always target the unknown population parameter values (like μ), never sample properties."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q35",
        text: "A right-tailed test is being performed. The computed test statistic is z = +1.45 and the critical value is z = +1.645. What is the conclusion?",
        options: ["Reject the null hypothesis", "Fail to reject the null hypothesis", "Change to a two-tailed test", "Accept the alternative hypothesis"],
        answer: 1,
        explain: "Because 1.45 does not exceed the critical threshold cutoff of 1.645, it rests within the non-rejection region."
    },
    {
        type: "sa",
        meta: "Part 4: Extended Mastery Concepts — Q36",
        text: "If a sample size is n = 11, state the degrees of freedom (df) needed to extract information from a Student's t-table.",
        correctKeywords: ["10"],
        explain: "Degrees of freedom are computed as n - 1. For n = 11, 11 - 1 = 10."
    },
    {
        type: "sa",
        meta: "Part 4: Extended Mastery Concepts — Q37",
        text: "State the mathematical symbol used in the alternative hypothesis statement for a non-directional test.",
        correctKeywords: ["≠", "!=", "not equal"],
        explain: "Non-directional tests use the 'not equal to' symbol to indicate interest in deviations on both sides."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q38",
        text: "The denominator of our test statistic formula represents the variability of sample means across repeated samples. What is it called?",
        options: ["Sample Standard Deviation", "Population Standard Error", "Variance Margin", "Standard Error of the Mean"],
        answer: 3,
        explain: "The value (σ/√n or s/√n) represents the standard error of the mean."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q39",
        text: "If you are using a cumulative normal probability table and look up a critical upper tail area of 0.05, what is the corresponding critical value z?",
        options: ["1.645", "1.96", "2.33", "2.575"],
        answer: 0,
        explain: "An upper tail area of 0.05 leaves a cumulative left area of 0.9500, which intersects at z = 1.645."
    },
    {
        type: "mc",
        meta: "Part 4: Extended Mastery Concepts — Q40",
        text: "Why is statistical hypothesis testing important in business management?",
        options: ["It eliminates all financial risks completely.", "It provides empirical proof to guide strategic decisions instead of relying on guesswork.", "It forces sample sizes to remain small.", "It guarantees that the alternative hypothesis is always proven correct."],
        answer: 1,
        explain: "Hypothesis testing uses data to evaluate claims, giving management an objective framework to minimize operational errors."
    },
    {
        type: "table_mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q41",
        text: "Examine the alternative condition line in the Jamovi footnote below. Determine the directional state of the evaluation.",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Weight Output</td><td>1.04</td><td>19.0</td><td>0.311</td></tr></tbody>
                <tfoot><tr><td colspan="4">Note. H_a: μ ≠ 25</td></tr></tfoot>`,
        options: ["Left-tailed directional test", "Right-tailed directional test", "Non-directional two-tailed test", "Bivariate evaluation model"],
        answer: 2,
        explain: "The footnote shows μ ≠ 25, which identifies a non-directional, two-tailed test."
    },
    {
        type: "table_mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q42",
        text: "Using the Jamovi table below, evaluate if the process mean significantly differs from 25 at α = 0.05.",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Weight Output</td><td>1.04</td><td>19.0</td><td class="highlight-p">0.311</td></tr></tbody>
                <tfoot><tr><td colspan="4">Note. H_a: μ ≠ 25</td></tr></tfoot>`,
        options: ["Yes, because p < 0.05", "No, because p = 0.311, which is greater than 0.05", "Yes, because the test statistic is positive", "No, because df is 19"],
        answer: 1,
        explain: "Since p = 0.311 is greater than alpha (0.05), we fail to reject the null hypothesis. The mean does not significantly differ from 25."
    },
    {
        type: "table_mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q43",
        text: "Refer to the next Jamovi database matrix below. If α is set at 0.01, what is the step-7 mathematical decision?",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Farmsize Student's t</td><td>2.84</td><td>22.0</td><td class="highlight-p">0.005</td></tr></tbody>
                <tfoot><tr><td colspan="4">Note. H_a: μ > 471</td></tr></tfoot>`,
        options: ["Fail to reject H₀", "Reject H₀", "Modify the alternative test metric", "Accept the baseline parameter model"],
        answer: 1,
        explain: "The p-value is 0.005. Since 0.005 is less than alpha (0.01), the null hypothesis is rejected."
    },
    {
        type: "table_mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q44",
        text: "What is the sample size (n) for the data evaluated in the Jamovi output matrix below?",
        table: `<thead><tr><th>One Sample T-Test</th><th>Statistic</th><th>df</th><th>p</th></tr></thead>
                <tbody><tr><td>Farmsize Student's t</td><td>2.84</td><td>22.0</td><td>0.005</td></tr></tbody>`,
        options: ["22", "23", "24", "2.84"],
        answer: 1,
        explain: "Since df = n - 1, we can solve for n: 22 = n - 1, which means n = 23."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q45",
        text: "A researcher states a null hypothesis as H₀: μ = 100. The sample mean is x̄ = 100. What is the calculated test statistic?",
        options: ["z = 0", "z = 1", "z = -1", "Cannot be determined without standard error"],
        answer: 0,
        explain: "If the sample mean equals the hypothesized mean, the numerator of the test statistic is 100 - 100 = 0, so the result is 0."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q46",
        text: "What assumption is made about the population distribution when performing a single-sample t-test with a small sample size?",
        options: ["The population follows a uniform pattern.", "The population is normally distributed.", "The population is skewed left.", "The population must be binomial."],
        answer: 1,
        explain: "For small sample sizes, t-tests assume that the underlying population from which the sample was drawn is normally distributed."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q47",
        text: "If a calculated t-statistic is t = -3.12 and the critical values are t_crit = ±2.576, what is the conclusion?",
        options: ["Fail to reject H₀", "Reject H₀", "Accept H₀", "Retest with lower alpha"],
        answer: 1,
        explain: "Because -3.12 is less than the lower critical boundary of -2.576, it falls into the lower rejection region."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q48",
        text: "Which of the following values cannot represent a p-value calculation?",
        options: ["0.0001", "0.05", "1.00", "-0.023"],
        answer: 3,
        explain: "A p-value is a probability, meaning its value must fall within the range of 0 to 1."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q49",
        text: "The power of a statistical test is defined as the probability of correctly rejecting a false null hypothesis. It is calculated as:",
        options: ["1 - α", "1 - β", "α + β", "β - α"],
        answer: 1,
        explain: "Power is represented mathematically as 1 - β, where β is the probability of a Type II error."
    },
    {
        type: "mc",
        meta: "Part 5: Advanced Jamovi Matrices — Q50",
        text: "If a two-tailed hypothesis test rejects the null hypothesis at α = 0.05, what can be inferred about the 95% confidence interval for the mean?",
        options: ["It will include the hypothesized mean μ.", "It will not include the hypothesized mean μ.", "It will center exactly at 0.", "It will contain all sample raw values."],
        answer: 1,
        explain: "If a test rejects the null hypothesis at a given significance level, the corresponding confidence interval will not contain the hypothesized mean value."
    }
];

let currentIndex = 0;
let score = 0;
let userAnswers = new Array(questions.length).fill(null);
let lockedQuestions = new Array(questions.length).fill(false);

function initQuiz() {
    document.getElementById("summary-container").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";
    document.getElementById("nav-footer").style.display = "flex";
    score = 0;
    currentIndex = 0;
    userAnswers.fill(null);
    lockedQuestions.fill(false);
    updateScoreDisplay();
    renderQuestion();
}

function updateScoreDisplay() {
    document.getElementById("score-counter").innerText = score;
    document.getElementById("question-index").innerText = `Question ${currentIndex + 1} of ${questions.length}`;
    const pct = ((currentIndex + 1) / questions.length) * 100;
    document.getElementById("progress-fill").style.width = `${pct}%`;
}

function renderQuestion() {
    updateScoreDisplay();
    const container = document.getElementById("quiz-container");
    const q = questions[currentIndex];
    
    document.getElementById("prev-btn").style.visibility = currentIndex === 0 ? "hidden" : "visible";
    document.getElementById("next-btn").innerText = currentIndex === questions.length - 1 ? "Finish Exam" : "Next Question";

    let html = `
        <div class="question-card animate-card">
            <div class="q-meta">${q.meta}</div>
            <div class="q-text">${q.text}</div>
    `;

    if (q.type === "table_mc") {
        html += `<table class="jamovi-table">${q.table}</table>`;
    }

    if (q.type === "mc" || q.type === "table_mc") {
        html += `<ul class="option-list">`;
        q.options.forEach((opt, idx) => {
            let cssClass = "";
            if (lockedQuestions[currentIndex]) {
                if (idx === q.answer) cssClass = "correct";
                else if (userAnswers[currentIndex] === idx) cssClass = "wrong";
            } else if (userAnswers[currentIndex] === idx) {
                cssClass = "selected";
            }
            html += `<li class="option-item ${cssClass}" onclick="selectOption(${idx})">${opt}</li>`;
        });
        html += `</ul>`;
    } else if (q.type === "sa") {
        const currentVal = userAnswers[currentIndex] || "";
        const isLocked = lockedQuestions[currentIndex];
        html += `
            <input type="text" class="input-text-area" id="sa-input" placeholder="Type manual metric or symbol response here..." value="${currentVal}" ${isLocked ? 'disabled' : ''}>
            ${!isLocked ? `<button class="btn" onclick="submitShortAnswer()">Verify Answer</button>` : ''}
        `;
    }

    let feedbackClass = "";
    let feedbackText = "";
    if (lockedQuestions[currentIndex]) {
        feedbackClass = "visible " + (isUserCorrect(currentIndex) ? "correct-style" : "wrong-style");
        feedbackText = `<strong>Rationale Strategy:</strong> ${q.explain}`;
    }
    html += `<div class="feedback-box ${feedbackClass}" id="feedback-panel">${feedbackText}</div></div>`;
    
    container.innerHTML = html;
}

function selectOption(idx) {
    if (lockedQuestions[currentIndex]) return;
    userAnswers[currentIndex] = idx;
    lockedQuestions[currentIndex] = true;
    
    if (idx === questions[currentIndex].answer) {
        score++;
    }
    renderQuestion();
}

function submitShortAnswer() {
    if (lockedQuestions[currentIndex]) return;
    const val = document.getElementById("sa-input").value.trim().toLowerCase();
    if (!val) return;

    userAnswers[currentIndex] = val;
    lockedQuestions[currentIndex] = true;

    const q = questions[currentIndex];
    const isCorrect = q.correctKeywords.some(keyword => val.includes(keyword.toLowerCase()));
    
    if (isCorrect) {
        score++;
    }
    renderQuestion();
}

function isUserCorrect(qIdx) {
    const q = questions[qIdx];
    if (q.type === "mc" || q.type === "table_mc") {
        return userAnswers[qIdx] === q.answer;
    } else if (q.type === "sa") {
        if (!userAnswers[qIdx]) return false;
        return q.correctKeywords.some(keyword => userAnswers[qIdx].toLowerCase().includes(keyword.toLowerCase()));
    }
    return false;
}

function nextQuestion() {
    if (currentIndex < questions.length - 1) {
        currentIndex++;
        renderQuestion();
    } else {
        showSummary();
    }
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
}

function showSummary() {
    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("nav-footer").style.display = "none";
    const summary = document.getElementById("summary-container");
    summary.style.display = "block";
    document.getElementById("final-score-display").innerText = `${score} / ${questions.length}`;
}

function resetQuiz() {
    initQuiz();
}

window.onload = initQuiz;
