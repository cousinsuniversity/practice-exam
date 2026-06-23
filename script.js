const questions = [];

// ==========================================
// LESSON 10: ONE POPULATION MEAN (30 Items)
// ==========================================
const l10 = [
    { text: "Which hypothesis always contains a statement of equality (=, ≤, or ≥)?", options: ["Alternative", "Null", "Research", "Directional"], ans: 1, exp: "Null Hypothesis (H₀) establishes the baseline equality." },
    { text: "What does a Type I error represent?", options: ["Rejecting false H₀", "Failing to reject true H₀", "Rejecting true H₀", "Failing to reject false H₀"], ans: 2, exp: "Type I error (Alpha) is falsely rejecting a true null hypothesis." },
    { text: "When must a t-test be used instead of a z-test?", options: ["Sample > 30", "Population SD (σ) is known", "Population SD (σ) is unknown", "Alpha is 0.05"], ans: 2, exp: "Unknown population standard deviation requires the Student's t-test." },
    { text: "If H_a is μ ≠ 50, what type of test is this?", options: ["Left-tailed", "Right-tailed", "Two-tailed", "No-tailed"], ans: 2, exp: "The ≠ operator implies a two-tailed test." },
    { text: "What is the formula for degrees of freedom in a one-sample t-test?", options: ["n", "n - 1", "n - 2", "n + 1"], ans: 1, exp: "df = n - 1 for a single sample." },
    { text: "Finding a defendant 'guilty' is equivalent to:", options: ["Failing to reject H₀", "Accepting H₀", "Rejecting H₀", "Modifying alpha"], ans: 2, exp: "Guilt overturns the presumption of innocence, mapping to rejecting H₀." },
    { text: "If p-value = 0.03 and α = 0.05, what is the decision?", options: ["Reject H₀", "Fail to reject H₀", "Accept H₀", "Inconclusive"], ans: 0, exp: "Since 0.03 < 0.05, reject the null hypothesis." },
    { text: "If a test statistic falls in the non-rejection region, what is the conclusion?", options: ["Reject H₀", "Fail to reject H₀", "The machine is broken", "Calculate a new alpha"], ans: 1, exp: "Landing inside critical boundaries means failing to reject H₀." },
    { text: "What does the denominator in the z-test formula represent?", options: ["Sample Mean", "Population Variance", "Standard Error", "Degrees of Freedom"], ans: 2, exp: "It represents the standard error of the sampling distribution." },
    { text: "Which of these describes alpha (α)?", options: ["Type I error probability", "Type II error probability", "Test Power", "Standard Error"], ans: 0, exp: "Alpha determines the maximum acceptable risk of a Type I error." },
    { text: "Jamovi shows p = 0.005. At α = 0.01, do you reject H₀?", options: ["Yes", "No", "Only if t is negative", "Need more info"], ans: 0, exp: "0.005 < 0.01, so H₀ is rejected." },
    { text: "A machine dispenses 500ml. You test if it dispenses LESS. What is H_a?", options: ["μ ≠ 500", "μ < 500", "μ > 500", "μ = 500"], ans: 1, exp: "'Less' implies a left-tailed directional test (<)." },
    { text: "If calculated t = 2.84 and t_crit = 1.717, what is the outcome?", options: ["Reject H₀", "Fail to reject H₀", "Accept H₀", "Test is invalid"], ans: 0, exp: "2.84 exceeds 1.717, falling into the rejection region." },
    { text: "If calculated z = -1.04 and z_crit = ±1.96, what is the outcome?", options: ["Reject H₀", "Fail to reject H₀", "Accept H_a", "Increase sample size"], ans: 1, exp: "-1.04 is between -1.96 and +1.96, so fail to reject H₀." },
    { text: "Jamovi outputs p = 0.311. At α = 0.05, what is the business decision?", options: ["Change is significant", "Maintain status quo", "Halt production", "Accept H_a"], ans: 1, exp: "Fail to reject H₀ means maintaining the status quo operations." },
    { text: "Which distribution is strictly used when population variance is known?", options: ["t-distribution", "z-distribution", "F-distribution", "Chi-square"], ans: 1, exp: "Known σ allows use of the standard normal z-distribution." },
    { text: "A one-tailed test has all of its alpha (α) concentrated where?", options: ["Split evenly", "In the center", "Entirely in one tail", "In the standard error"], ans: 2, exp: "Directional tests place the entire rejection region on one side." },
    { text: "What is the consequence of a Type II error?", options: ["False alarm", "Missed detection of a true effect", "Rejecting a true claim", "Lowering alpha"], ans: 1, exp: "Type II error is failing to reject H₀ when H_a is actually true." },
    { text: "For n=23 in a one-sample t-test, what are the degrees of freedom?", options: ["23", "22", "21", "24"], ans: 1, exp: "23 - 1 = 22." },
    { text: "Jamovi's 'Statistic' column for a t-test displays what value?", options: ["p-value", "Degrees of freedom", "Computed t-value", "Sample mean"], ans: 2, exp: "The 'Statistic' column holds the calculated test statistic." },
    { text: "In hypothesis testing, what is always assumed to be true at the start?", options: ["Alternative Hypothesis", "Null Hypothesis", "Level of Significance", "Sample Statistic"], ans: 1, exp: "The null is the presumed baseline truth." },
    { text: "If you want to prove market share increased past 60%, what is H₀?", options: ["μ > 0.60", "μ < 0.60", "μ = 0.60", "μ ≠ 0.60"], ans: 2, exp: "H₀ always contains the equality condition." },
    { text: "If p-value = 0.057 and α = 0.05, what is the conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Test is significant", "Accept H_a"], ans: 1, exp: "0.057 is NOT less than 0.05, so fail to reject." },
    { text: "What happens to the critical value in a two-tailed test compared to a one-tailed test (same α)?", options: ["Moves closer to mean", "Moves further into tails", "Remains exactly same", "Becomes zero"], ans: 1, exp: "Splitting alpha means looking up a smaller tail area, pushing the boundary outward." },
    { text: "Which tool requires degrees of freedom to determine the critical region?", options: ["z-table", "t-table", "Normal curve", "Population parameter"], ans: 1, exp: "The t-distribution curve changes shape based on df." },
    { text: "If H_a is μ > 30, where is the rejection region located?", options: ["Left tail", "Right tail", "Both tails", "Center"], ans: 1, exp: "A 'greater than' alternative points to the right tail." },
    { text: "A test yields z = 3.00. The critical z is 1.645. Decision?", options: ["Fail to reject H₀", "Reject H₀", "Accept H₀", "Type II error"], ans: 1, exp: "3.00 is far past 1.645." },
    { text: "If the null hypothesis is rejected, what can be said about the sample data?", options: ["It is typical", "It is statistically significant", "It proves H₀", "It is an error"], ans: 1, exp: "Rejecting H₀ implies the findings are statistically significant." },
    { text: "What is the final step (Step 8) in the testing process?", options: ["Compute t", "Set alpha", "Make business decision", "Calculate df"], ans: 2, exp: "Applying statistical findings to a real-world managerial choice." },
    { text: "What does 'status quo' refer to in statistics?", options: ["H_a", "Type I error", "H₀", "p-value"], ans: 2, exp: "H₀ represents the current, unchanged state." }
];

// ==========================================
// LESSON 11: TWO POPULATION MEANS (30 Items)
// ==========================================
const l11 = [
    { text: "Comparing scores of Section A vs Section B requires which test?", options: ["Paired t-test", "Independent t-test", "One-Sample z", "ANOVA"], ans: 1, exp: "The groups are distinct and not linked." },
    { text: "Comparing patient weights BEFORE and AFTER a diet uses which test?", options: ["Independent t-test", "One-Sample z", "Paired t-test", "Chi-Square"], ans: 2, exp: "Measurements are taken from the same individuals twice." },
    { text: "In an independent t-test, what does Levene's test check?", options: ["Normality", "Homogeneity of Variances", "Independence", "Means"], ans: 1, exp: "Levene's tests if the two groups have equal variances." },
    { text: "If Levene's test p-value < 0.05, what is the adjustment?", options: ["Use Student's t", "Use Welch's t", "Use Paired t", "Stop the test"], ans: 1, exp: "Significant Levene's means unequal variances, triggering Welch's correction." },
    { text: "What is H₀ for a two-sample independent t-test?", options: ["μ₁ > μ₂", "μ₁ < μ₂", "μ₁ = μ₂", "μ₁ ≠ μ₂"], ans: 2, exp: "H₀ states there is no difference between the two group means." },
    { text: "In a paired t-test, what are we analyzing?", options: ["Group totals", "Differences between pairs (d)", "Variance of Group 1", "Standard error"], ans: 1, exp: "Paired tests analyze the mean of the differences." },
    { text: "Independent t-test yields p = 0.002 (α = 0.05). Is there a difference?", options: ["Yes", "No", "Cannot determine", "Only if variances equal"], ans: 0, exp: "p < α means a significant difference exists." },
    { text: "Comparing salaries of men and women uses:", options: ["Paired t", "Independent t", "One-sample z", "One-sample t"], ans: 1, exp: "Men and women are two independent groups." },
    { text: "Which test requires equal sample sizes in both groups necessarily?", options: ["Independent t", "Welch's t", "Paired t", "Levene's"], ans: 2, exp: "Paired tests require matched pairs, hence exactly equal sample counts." },
    { text: "If Levene's test p = 0.450, which t-test output do you read?", options: ["Welch's t", "Student's t (Equal variances assumed)", "Paired t", "Mann-Whitney"], ans: 1, exp: "p > 0.05 means equal variances are assumed." },
    { text: "What is the alternative hypothesis if we suspect Group 1 is greater than Group 2?", options: ["μ₁ ≠ μ₂", "μ₁ = μ₂", "μ₁ > μ₂", "μ₁ < μ₂"], ans: 2, exp: "Directional right-tailed test comparing two means." },
    { text: "Degrees of freedom for a paired t-test with 15 pairs is:", options: ["30", "29", "14", "15"], ans: 2, exp: "df = n - 1 where n is the number of pairs (15 - 1 = 14)." },
    { text: "Degrees of freedom for an independent t-test (equal variances) with n1=10 and n2=12 is:", options: ["22", "21", "20", "10"], ans: 2, exp: "df = n1 + n2 - 2 = 10 + 12 - 2 = 20." },
    { text: "If H_a is μ_d < 0 for a paired test, what are we testing?", options: ["Increase", "Decrease", "No change", "Difference"], ans: 1, exp: "Mean difference less than zero indicates a decrease." },
    { text: "Jamovi shows Welch's t p=0.012. Conclusion at α=0.05?", options: ["Reject H₀", "Fail to reject H₀", "Run Levene's", "Accept H₀"], ans: 0, exp: "0.012 < 0.05, so the group means are significantly different." },
    { text: "Which test assumes measurements are dependent?", options: ["Independent t", "Paired t", "One-sample z", "Levene's test"], ans: 1, exp: "Paired samples consist of dependent measurements (e.g., twins or pre/post)." },
    { text: "What is the null hypothesis for Levene's test?", options: ["Means are equal", "Variances are equal", "Variances are zero", "Means are zero"], ans: 1, exp: "Levene's H₀ is that population variances are exactly equal." },
    { text: "If an independent t-test has p=0.880, what is the business decision?", options: ["Change strategy", "Groups perform differently", "Groups perform similarly", "Halt operations"], ans: 2, exp: "Fail to reject H₀ means no proven difference between groups." },
    { text: "What symbol denotes the mean of the paired differences?", options: ["μ₁", "x̄", "μ_d", "σ_d"], ans: 2, exp: "μ_d represents the true mean of differences." },
    { text: "Comparing mileage of Car A vs Car B driven by different drivers uses:", options: ["Paired t", "Independent t", "ANOVA", "Regression"], ans: 1, exp: "No pairing connection between the two sets of cars/drivers." },
    { text: "Comparing left arm vs right arm blood pressure of the SAME patients uses:", options: ["Independent t", "Paired t", "One-way ANOVA", "Levene's"], ans: 1, exp: "Measurements linked to the same subject are paired." },
    { text: "What is the primary assumption to check before choosing Student's vs Welch's?", options: ["Normality", "Independence", "Equal Variances", "Sample Size"], ans: 2, exp: "Equal variances determine the specific independent t-test variant." },
    { text: "If t_calc = 0.50 and t_crit = 2.10, conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Accept H_a", "Test invalid"], ans: 1, exp: "0.50 falls in the non-rejection region." },
    { text: "A paired t-test is mathematically equivalent to:", options: ["Two-sample z-test", "One-sample t-test on differences", "ANOVA", "Chi-square"], ans: 1, exp: "It performs a single-mean test on the computed differences column." },
    { text: "If Levene's p = 0.001, the assumption of equal variances is:", options: ["Met", "Violated", "Inconclusive", "Irrelevant"], ans: 1, exp: "Rejecting Levene's H₀ means variances are significantly unequal (violated)." },
    { text: "When H_a: μ₁ - μ₂ ≠ 0, what does this mean?", options: ["μ₁ > μ₂", "μ₁ < μ₂", "The means are not equal", "The means are equal"], ans: 2, exp: "Difference not being zero means the means are different." },
    { text: "In Jamovi, 'Mean Difference' in an independent t-test represents:", options: ["x̄₁ + x̄₂", "x̄₁ - x̄₂", "μ_d", "Standard Error"], ans: 1, exp: "It shows the absolute subtraction of the two sample means." },
    { text: "If a 95% confidence interval for the difference between two means contains ZERO, what is the conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Variances are unequal", "Means are significant"], ans: 1, exp: "If the interval includes zero, there might be no difference (Fail to reject H₀)." },
    { text: "Which variable type is the grouping variable in an independent t-test?", options: ["Continuous", "Categorical (Nominal)", "Ratio", "Interval"], ans: 1, exp: "The grouping variable splits data into distinct categories (e.g., Male/Female)." },
    { text: "A pharmaceutical company tests a drug vs placebo. Test type?", options: ["Paired t", "Independent t", "One-sample z", "Correlation"], ans: 1, exp: "Drug group and Placebo group are two independent samples." }
];

// ==========================================
// LESSON 12: POPULATION PROPORTIONS (30 Items)
// ==========================================
const l12 = [
    { text: "A proportion test analyzes what kind of data?", options: ["Continuous", "Categorical (Success/Failure)", "Ranked", "Ordinal"], ans: 1, exp: "Proportions count specific outcomes against a total categorical set." },
    { text: "What is the symbol for the sample proportion?", options: ["μ", "x̄", "p̂ (p-hat)", "σ"], ans: 2, exp: "p̂ is the ratio of successes in a sample." },
    { text: "To use the normal approximation, what must be true?", options: ["np ≥ 5, nq ≥ 5", "n > 30", "SD is known", "df > 10"], ans: 0, exp: "Expected successes and failures must both be at least 5." },
    { text: "Testing if exactly 60% own a laptop, what is H_a?", options: ["p > 0.60", "p < 0.60", "p ≠ 0.60", "p = 0.60"], ans: 2, exp: "'Exactly' implies equality for H₀, making H_a not equal." },
    { text: "In comparing two proportions, what is p̄ (p-bar)?", options: ["Degrees of freedom", "Pooled proportion", "Alpha", "Critical value"], ans: 1, exp: "p̄ combines both samples to estimate standard error under H₀." },
    { text: "Two-proportion test yields z = 3.45, z_crit = 1.96. Conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Accept H₀", "Invalid test"], ans: 0, exp: "3.45 > 1.96, indicating a significant difference." },
    { text: "What statistical symbol represents the TRUE population proportion?", options: ["p", "p̂", "x̄", "μ"], ans: 0, exp: "The parameter is p (or π)." },
    { text: "If 40 out of 100 people say YES, what is p̂?", options: ["40", "100", "0.40", "0.60"], ans: 2, exp: "p̂ = x / n = 40 / 100 = 0.40." },
    { text: "What is 'q' in proportion formulas?", options: ["p + 1", "1 - p", "p * n", "Standard Error"], ans: 1, exp: "q is the probability of failure (1 - p)." },
    { text: "Testing if defect rate dropped below 5%. H_a is:", options: ["p = 0.05", "p > 0.05", "p < 0.05", "p ≠ 0.05"], ans: 2, exp: "Dropped below indicates a left-tailed test." },
    { text: "Which distribution is typically used for large-sample proportion testing?", options: ["t-distribution", "F-distribution", "Chi-Square", "z-distribution"], ans: 3, exp: "Large samples allow normal approximation via the z-test." },
    { text: "If n=50 and p=0.10, is np ≥ 5 met?", options: ["Yes (5 ≥ 5)", "No", "Inconclusive", "Only if nq < 5"], ans: 0, exp: "50 * 0.10 = 5, which satisfies the requirement." },
    { text: "A two-proportion test H₀ states:", options: ["p₁ > p₂", "p₁ < p₂", "p₁ = p₂", "p₁ ≠ p₂"], ans: 2, exp: "H₀ asserts no difference between the two population proportions." },
    { text: "If p-value for a proportion test is 0.0001 (α=0.05), decision?", options: ["Fail to reject", "Reject H₀", "Accept H₀", "Retest"], ans: 1, exp: "Extremely low p-value strongly rejects the null." },
    { text: "Comparing male vs female voting preference uses which proportion test?", options: ["One-proportion z", "Two-proportion z", "ANOVA", "Paired t"], ans: 1, exp: "Comparing two independent categorical groups." },
    { text: "What is the numerator of the one-proportion z-test formula?", options: ["p - p̂", "p̂ - p", "p₁ - p₂", "x̄ - μ"], ans: 1, exp: "It calculates the difference between sample proportion and hypothesized proportion." },
    { text: "If the pooled proportion p̄ = 0.50, what is q̄?", options: ["0.25", "1.50", "0.50", "0.00"], ans: 2, exp: "1 - 0.50 = 0.50." },
    { text: "If a confidence interval for p₁ - p₂ is (-0.05, 0.10), conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Significant difference", "Proportions are 0"], ans: 1, exp: "The interval contains zero, so there may be no difference." },
    { text: "Testing if a coin is fair. What is the hypothesized p?", options: ["1.0", "0.50", "0.0", "0.25"], ans: 1, exp: "A fair coin has a 50% chance of heads/tails." },
    { text: "What determines the width of a confidence interval for a proportion?", options: ["Sample size only", "Sample size and confidence level", "Population size", "Alpha only"], ans: 1, exp: "Larger samples narrow it; higher confidence widens it." },
    { text: "Jamovi requires data in what format for proportion testing?", options: ["Continuous numeric", "Categorical factors", "Ordinal ranks", "Standardized z-scores"], ans: 1, exp: "Proportions are derived from counting factor levels." },
    { text: "If z_calc = -2.50 and left-tail z_crit = -1.645, conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Accept H₀", "Inconclusive"], ans: 0, exp: "-2.50 is further left than -1.645 (rejection region)." },
    { text: "Which hypothesis tests the claim 'Majority of students prefer online'? ", options: ["H_a: p > 0.50", "H_a: p < 0.50", "H_a: p = 0.50", "H₀: p > 0.50"], ans: 0, exp: "Majority means strictly greater than 50%." },
    { text: "Standard error for a proportion is heavily dependent on:", options: ["Sample mean", "Sample size (n)", "Degrees of freedom", "Population mean"], ans: 1, exp: "n is in the denominator of the standard error formula." },
    { text: "A political poll checks if a candidate has >50% support. Test?", options: ["Two-proportion z", "One-proportion z", "Paired t", "ANOVA"], ans: 1, exp: "Testing a single sample against a known 50% benchmark." },
    { text: "If p̂₁ = 0.60 and p̂₂ = 0.60, the z-statistic will be:", options: ["1.96", "0.00", "-1.96", "Undefined"], ans: 1, exp: "The numerator is (0.60 - 0.60) = 0." },
    { text: "In a proportion test, the variance reaches its maximum when p is:", options: ["0.01", "0.99", "0.50", "1.00"], ans: 2, exp: "p*q is maximized at 0.50 * 0.50 = 0.25." },
    { text: "Rejecting H₀ in a two-proportion test means:", options: ["Proportions are equal", "Proportions are significantly different", "Samples are too small", "Variances are equal"], ans: 1, exp: "It confirms a statistical difference between the groups." },
    { text: "What is x in the formula p̂ = x/n?", options: ["Mean", "Sample size", "Number of successes", "Standard deviation"], ans: 2, exp: "x counts the individuals possessing the specific trait." },
    { text: "If a company claims 1% defect rate, and a sample shows 1.5%, we use a proportion test to see if:", options: ["1.5% is significantly higher than 1%", "1% equals 1.5%", "Sample size is large", "Defects are zero"], ans: 0, exp: "The test evaluates if the observed increase is statistically significant or random." }
];

// ==========================================
// LESSON 13: ANOVA (30 Items)
// ==========================================
const l13 = [
    { text: "Primary purpose of One-Way ANOVA?", options: ["Compare 2 means", "Compare 3+ independent means", "Test proportions", "Find correlation"], ans: 1, exp: "ANOVA tests for differences among three or more group means." },
    { text: "Null hypothesis for a One-Way ANOVA?", options: ["All means different", "At least one mean different", "All means equal", "Variances unequal"], ans: 2, exp: "H₀: μ₁ = μ₂ = μ₃ = ..." },
    { text: "If ANOVA is significant, it tells you:", options: ["All means identical", "At least one mean differs", "Group 1 > Group 2", "Variances are zero"], ans: 1, exp: "ANOVA confirms a difference exists, but not specifically where." },
    { text: "Distribution used for ANOVA?", options: ["z", "t", "Chi-square", "F"], ans: 3, exp: "ANOVA uses the F-distribution (ratio of variances)." },
    { text: "Test performed AFTER a significant ANOVA?", options: ["Pre-hoc", "Post-hoc (e.g., Tukey)", "Levene's", "Welch's"], ans: 1, exp: "Post-hoc tests identify EXACTLY which groups differ." },
    { text: "F-statistic is a ratio of:", options: ["Between-variance / Within-variance", "Within / Between", "Total / Mean", "Sample / Population"], ans: 0, exp: "F = MSB / MSE." },
    { text: "Jamovi ANOVA p=0.014 (α=0.05). Conclusion?", options: ["Fail to reject H₀", "Reject H₀, at least one mean differs", "Accept H₀", "Run Levene's"], ans: 1, exp: "p < α means a significant overall difference exists." },
    { text: "Acronym for Analysis of Variance?", options: ["AOV", "ANVA", "ANOVA", "ANVAR"], ans: 2, exp: "ANalysis Of VAriance." },
    { text: "What does 'One-Way' in One-Way ANOVA mean?", options: ["One dependent variable", "One independent variable (factor)", "One tail", "One sample"], ans: 1, exp: "It tests the effect of a single categorical factor (e.g., Diet Type)." },
    { text: "If MSG (Between) is much larger than MSE (Within), F will be:", options: ["Negative", "Close to zero", "Large (>1)", "Exactly 1"], ans: 2, exp: "A large numerator produces a large F-statistic, leading to significance." },
    { text: "What is MSE in ANOVA?", options: ["Mean Square Error (Within-group variance)", "Mean Sum Exact", "Margin Standard Error", "Main Sample Effect"], ans: 0, exp: "MSE estimates the random, unexplained variance within groups." },
    { text: "If the null hypothesis is true, F is expected to be close to:", options: ["0", "1", "10", "100"], ans: 1, exp: "If MSG ≈ MSE, the ratio F will be approximately 1." },
    { text: "Which assumption is NOT required for One-Way ANOVA?", options: ["Normality", "Homogeneity of Variances", "Independence", "Equal sample sizes strictly required"], ans: 3, exp: "ANOVA can handle unequal sample sizes, though equal is optimal." },
    { text: "What test checks the equal variance assumption in ANOVA?", options: ["Tukey's HSD", "Levene's Test", "Pearson's r", "Chi-square"], ans: 1, exp: "Levene's checks homogeneity of variance before interpreting ANOVA." },
    { text: "If Levene's test p < 0.05 in ANOVA, what should you use?", options: ["Standard Fisher's ANOVA", "Welch's ANOVA", "Paired t-test", "Pearson's"], ans: 1, exp: "Welch's ANOVA adjusts for violated equal variance assumptions." },
    { text: "How many p-values are generated in the MAIN ANOVA table?", options: ["One for each group", "One overall p-value", "Three", "Zero"], ans: 1, exp: "The omnibus ANOVA provides a single p-value for the overall model." },
    { text: "Tukey's HSD is used to:", options: ["Compare means in pairs", "Check normality", "Calculate F", "Determine alpha"], ans: 0, exp: "It runs multiple pairwise comparisons while controlling Type I error." },
    { text: "If an ANOVA p-value is 0.88, should you run a post-hoc test?", options: ["Yes", "No", "Always", "Only Tukey"], ans: 1, exp: "If the overall ANOVA finds no difference, post-hoc testing is unnecessary." },
    { text: "Degrees of freedom Between (df_between) is calculated as:", options: ["N - 1", "k - 1 (k = number of groups)", "N - k", "n - 1"], ans: 1, exp: "It depends on how many categories/groups (k) you are comparing." },
    { text: "Degrees of freedom Within (df_within) is calculated as:", options: ["k - 1", "N - k (Total observations - groups)", "N - 1", "n + k"], ans: 1, exp: "Total sample size minus the number of groups." },
    { text: "Total Variance in ANOVA is split into:", options: ["Between and Within", "Alpha and Beta", "Means and Medians", "Standard and Error"], ans: 0, exp: "Total Sum of Squares = SS_Between + SS_Within." },
    { text: "Jamovi post-hoc table shows p=0.04 between Diet A and Diet B. Conclusion?", options: ["Diets A and B are same", "Diets A and B are significantly different", "ANOVA is invalid", "Run another test"], ans: 1, exp: "p < 0.05 indicates a significant pairwise difference." },
    { text: "A researcher tests 4 fertilizers on crop yield. The independent variable is:", options: ["Crop yield", "Fertilizer type", "Sunlight", "Water"], ans: 1, exp: "Fertilizer type is the categorical grouping factor." },
    { text: "If F_calc = 4.56 and F_crit = 3.10, conclusion?", options: ["Reject H₀", "Fail to reject H₀", "Accept H₀", "Test invalid"], ans: 0, exp: "Calculated F exceeds critical F; reject null." },
    { text: "Can an F-statistic be negative?", options: ["Yes", "No", "Only if means are negative", "Only if variance is 0"], ans: 1, exp: "Variances are squared values, so their ratio (F) is always positive." },
    { text: "Which visual plot is best for presenting ANOVA results?", options: ["Scatterplot", "Pie chart", "Box plots / Mean plots with error bars", "Histogram"], ans: 2, exp: "Box plots or mean plots visually compare the spread and centers of multiple groups." },
    { text: "If 3 groups have means of 10, 10, and 10, the Between-group variance will be:", options: ["Large", "Zero", "Negative", "100"], ans: 1, exp: "If all group means are identical, there is no variance between them." },
    { text: "ANOVA is an extension of which statistical test?", options: ["One-sample z-test", "Independent Samples t-test", "Chi-square", "Pearson correlation"], ans: 1, exp: "ANOVA generalizes the independent t-test to 3 or more groups." },
    { text: "In Jamovi, the ANOVA table row labeled 'Residuals' refers to:", options: ["Between-groups", "Within-groups (Error)", "Total", "Alpha"], ans: 1, exp: "Residuals represent the unexplained within-group error." },
    { text: "A significant ANOVA means we have proven the alternative hypothesis:", options: ["H_a: μ₁ ≠ μ₂ ≠ μ₃", "H_a: At least one μ is different", "H_a: All μ are unequal", "H_a: μ > 0"], ans: 1, exp: "The alternative simply states that not all means are equal; at least one stands out." }
];

// ==========================================
// LESSON 14: LINEAR REGRESSION & CORRELATION (30 Items)
// ==========================================
const l14 = [
    { text: "Pearson's r measures:", options: ["Difference in means", "Strength/direction of linear relationship", "Cause/effect", "Goodness of fit"], ans: 1, exp: "It quantifies how closely points hug a straight line." },
    { text: "Range of Pearson's r?", options: ["0 to 1", "-1 to 1", "-100 to 100", "0 to infinity"], ans: 1, exp: "r goes from -1 (perfect negative) to +1 (perfect positive)." },
    { text: "If r = -0.85, this indicates:", options: ["Strong positive", "Weak negative", "Strong negative", "No relationship"], ans: 2, exp: "Close to -1 means a strong inverse linear trend." },
    { text: "In ŷ = a + bx, what is 'b'?", options: ["Y-intercept", "Correlation", "Slope", "Standard error"], ans: 2, exp: "The slope dictates how much Y changes for every 1-unit increase in X." },
    { text: "What does R² (Coefficient of Determination) tell you?", options: ["Slope", "Exact y-value", "% of variance in Y explained by X", "Error rate"], ans: 2, exp: "R² shows how well the independent variable explains the dependent variable." },
    { text: "True or False: Correlation implies causation.", options: ["True", "False", "Only if r=1", "Only if p<0.05"], ans: 1, exp: "Correlation does NOT prove one variable causes the other." },
    { text: "If ŷ = 10 + 2x, predict y when x = 5.", options: ["10", "12", "20", "25"], ans: 2, exp: "10 + 2(5) = 20." },
    { text: "What letter denotes Pearson correlation?", options: ["r", "p", "z", "F"], ans: 0, exp: "Sample correlation coefficient is 'r'." },
    { text: "If dots on a scatterplot form a perfect circle, r is roughly:", options: ["1.0", "-1.0", "0.0", "0.5"], ans: 2, exp: "A circular cloud shows zero linear direction." },
    { text: "What is the dependent variable?", options: ["X (Predictor)", "Y (Response)", "r", "R²"], ans: 1, exp: "Y is the outcome we are trying to predict." },
    { text: "If r = 0.90, what is R²?", options: ["0.90", "0.81", "1.80", "0.00"], ans: 1, exp: "0.90 * 0.90 = 0.81 (or 81%)." },
    { text: "A negative slope (b) means:", options: ["As X goes up, Y goes up", "As X goes up, Y goes down", "No relationship", "Calculation error"], ans: 1, exp: "Negative slope indicates an inverse relationship." },
    { text: "In ŷ = a + bx, what is 'a'?", options: ["Slope", "Y-intercept", "Correlation", "Error"], ans: 1, exp: "The y-intercept is where the line crosses the Y-axis (when X=0)." },
    { text: "What is the null hypothesis for a Pearson correlation test?", options: ["r = 1", "r = -1", "ρ (rho) = 0", "μ = 0"], ans: 2, exp: "H₀ assumes there is zero population correlation." },
    { text: "If Jamovi gives a correlation p-value of 0.001, conclusion?", options: ["No linear relationship", "Significant linear relationship exists", "r must be negative", "R² is zero"], ans: 1, exp: "Reject H₀; a significant correlation is present." },
    { text: "What visual plot is used to inspect correlation?", options: ["Bar chart", "Pie chart", "Scatterplot", "Histogram"], ans: 2, exp: "Scatterplots map X and Y coordinates to show linear trends." },
    { text: "Extrapolation in regression means:", options: ["Predicting inside data range", "Predicting far outside measured X values", "Calculating r", "Squaring r"], ans: 1, exp: "Extrapolation is risky because the linear trend might not hold outside known data." },
    { text: "If X is hours studied and Y is exam score, 'a' (intercept) represents:", options: ["Score if hours = 0", "Score if hours = max", "Average score", "Increase per hour"], ans: 0, exp: "Intercept is the predicted Y when X is exactly zero." },
    { text: "If X is hours studied and Y is exam score, 'b' (slope) represents:", options: ["Score if hours = 0", "Expected point increase per extra hour studied", "Max score", "Correlation"], ans: 1, exp: "Slope is the rate of change in Y per unit of X." },
    { text: "What does the 'Line of Best Fit' minimize?", options: ["R²", "Sum of squared residuals (errors)", "Correlation", "Y-intercept"], ans: 1, exp: "Ordinary Least Squares (OLS) minimizes the squared distances from points to the line." },
    { text: "A residual is the difference between:", options: ["X and Y", "Actual Y and Predicted ŷ", "r and R²", "a and b"], ans: 1, exp: "Residual = Observed Y - Predicted Y." },
    { text: "If R² = 0.60, what percentage of variance is UNEXPLAINED?", options: ["60%", "40%", "0%", "100%"], ans: 1, exp: "100% - 60% explained = 40% unexplained error." },
    { text: "Which r-value indicates the strongest relationship?", options: ["0.75", "-0.20", "-0.88", "0.10"], ans: 2, exp: "Magnitude (distance from 0) matters. |-0.88| is the largest." },
    { text: "If you switch the X and Y axes on a scatterplot, Pearson's r will:", options: ["Invert sign", "Become zero", "Stay exactly the same", "Square itself"], ans: 2, exp: "Correlation is symmetrical; it doesn't matter which is X or Y." },
    { text: "Can R² be negative?", options: ["Yes", "No", "Only if r is negative", "Only if slope is negative"], ans: 1, exp: "It is a squared value, so it ranges from 0 to 1 (0% to 100%)." },
    { text: "Which test checks if the regression slope is significantly different from zero?", options: ["Chi-square", "t-test for slope", "Levene's", "Goodness of fit"], ans: 1, exp: "A t-test (or F-test in ANOVA table) tests the significance of the slope coefficient." },
    { text: "If a scatterplot shows a perfect U-shape (parabola), Pearson's r will be:", options: ["1.0", "-1.0", "Close to 0", "Undefined"], ans: 2, exp: "Pearson only detects LINEAR trends; a U-shape yields near-zero r." },
    { text: "In Jamovi, 'Estimate' in the regression coefficients table refers to:", options: ["p-values", "a and b values", "R²", "Sample size"], ans: 1, exp: "The estimates are the calculated intercept and slope." },
    { text: "If the correlation between Age and Speed is -0.70, older people generally:", options: ["Run faster", "Run slower", "Run the same speed", "Cannot predict"], ans: 1, exp: "Negative correlation: as Age (X) increases, Speed (Y) decreases." },
    { text: "Multicollinearity occurs when:", options: ["X and Y are unrelated", "Independent variables are highly correlated with each other", "Residuals are zero", "Sample size is small"], ans: 1, exp: "A problem in multiple regression where predictors overlap too much." }
];

// ==========================================
// LESSON 15: CHI-SQUARE TESTS (30 Items)
// ==========================================
const l15 = [
    { text: "Chi-Square tests evaluate what type of data?", options: ["Continuous", "Categorical Counts", "Interval", "Ratio"], ans: 1, exp: "Chi-square uses frequency counts of categories." },
    { text: "Which test checks if sample distribution matches a theoretical one?", options: ["Independence", "Goodness of Fit", "ANOVA", "Regression"], ans: 1, exp: "Goodness of Fit checks data against an expected specific ratio (e.g., 50/50/50)." },
    { text: "Which test checks if two categorical variables are related?", options: ["Goodness of Fit", "Test of Independence", "Paired t-test", "ANOVA"], ans: 1, exp: "Tests if Row categories are independent of Column categories." },
    { text: "Null hypothesis for Chi-Square Test of Independence?", options: ["Dependent", "Independent (Not associated)", "Equal means", "Unequal proportions"], ans: 1, exp: "H₀: Variables are completely unrelated/independent." },
    { text: "Chi-Square compares 'Observed' frequencies against:", options: ["Means", "Expected Frequencies", "SDs", "Variances"], ans: 1, exp: "Formula uses (O - E)² / E." },
    { text: "Critical requirement for expected frequencies in Chi-Square?", options: ["Sum to 100", "Every cell ≥ 5", "Must equal observed", "Must be negative"], ans: 1, exp: "Expected counts must be at least 5 for the approximation to hold." },
    { text: "Test of Independence yields p = 0.001. Conclusion?", options: ["Independent", "Reject H₀, variables are dependent", "Fail to reject H₀", "Perfect fit"], ans: 1, exp: "p < α means a significant association exists." },
    { text: "Data organized in rows and columns is called a:", options: ["ANOVA table", "Contingency table", "Regression table", "Polygon"], ans: 1, exp: "A crosstabulation or contingency table tracks intersecting category counts." },
    { text: "Chi-Square distribution shape is:", options: ["Symmetrical normal", "Right-skewed", "Left-skewed", "Uniform"], ans: 1, exp: "It is bounded by zero and right-skewed, flattening as df increases." },
    { text: "Can a calculated Chi-Square (χ²) statistic be negative?", options: ["Yes", "No", "Only if O < E", "Only in Goodness of Fit"], ans: 1, exp: "The formula squares the differences, so χ² is always positive (≥0)." },
    { text: "Degrees of freedom for Goodness of Fit?", options: ["k - 1 (k = categories)", "(r-1)(c-1)", "n - 1", "n - 2"], ans: 0, exp: "Number of categories minus 1." },
    { text: "Degrees of freedom for a Contingency Table (Independence)?", options: ["k - 1", "(Rows - 1) * (Columns - 1)", "n - 1", "Total cells - 1"], ans: 1, exp: "df = (r - 1)(c - 1)." },
    { text: "Testing if M&M colors match the company's claimed 20% each uses:", options: ["Independence", "Goodness of Fit", "ANOVA", "Pearson r"], ans: 1, exp: "Testing observed counts against a theoretical claimed distribution." },
    { text: "Testing if Gender (M/F) is associated with Voting Preference (A/B) uses:", options: ["Goodness of Fit", "Test of Independence", "One-Way ANOVA", "Paired t"], ans: 1, exp: "Testing two categorical variables for association." },
    { text: "If Observed (O) perfectly matches Expected (E) in all cells, χ² equals:", options: ["1.0", "0.0", "100", "-1.0"], ans: 1, exp: "(O - E) = 0 for all cells, so the sum is 0." },
    { text: "A Chi-Square test is always a:", options: ["Left-tailed test", "Right-tailed test", "Two-tailed test", "No-tailed test"], ans: 1, exp: "Because χ² is always positive, we only look at the extreme right tail for significance." },
    { text: "If χ²_calc = 15.2 and χ²_crit = 9.48, conclusion?", options: ["Fail to reject H₀", "Reject H₀", "Accept H₀", "Test invalid"], ans: 1, exp: "15.2 is past the 9.48 boundary into the rejection region." },
    { text: "What happens if expected frequency assumption (<5) is violated in a 2x2 table?", options: ["Use Yates' correction or Fisher's Exact", "Ignore it", "Use ANOVA", "Change alpha to 0.10"], ans: 0, exp: "Fisher's Exact test or continuity corrections adjust for small counts." },
    { text: "To calculate Expected frequency for a cell in a contingency table:", options: ["(Row Total * Column Total) / Grand Total", "Row + Column", "Grand Total / Cells", "Observed / 2"], ans: 0, exp: "Expected count assumes independence: (R * C) / N." },
    { text: "If p-value = 0.50 for a Test of Independence, what do you conclude?", options: ["Variables are highly associated", "Fail to reject H₀; no evidence of association", "Reject H₀", "Variables cause each other"], ans: 1, exp: "High p-value means the variables operate independently." },
    { text: "In Goodness of Fit, what is the null hypothesis?", options: ["Observed fits expected", "Observed does not fit expected", "Means are equal", "Variables are independent"], ans: 0, exp: "H₀ claims the data follows the expected/theoretical distribution perfectly." },
    { text: "Which of these is NOT an appropriate use of Chi-Square?", options: ["Blood type vs Disease presence", "Flavor preference across regions", "Height (cm) vs Weight (kg)", "Dice fairness check"], ans: 2, exp: "Height and Weight are continuous. They require correlation/regression, not Chi-Square." },
    { text: "If throwing a 6-sided die 60 times, what is the expected frequency for each face?", options: ["5", "10", "15", "60"], ans: 1, exp: "60 total rolls / 6 faces = 10 expected per face if fair." },
    { text: "If a die fairness test rejects H₀, it means:", options: ["The die is fair", "The die is loaded/biased", "We need more rolls", "Expected counts were wrong"], ans: 1, exp: "Rejecting 'fits expected equal distribution' proves the die is biased." },
    { text: "In Jamovi, where do you place the categorical variables for an Independence test?", options: ["Dependent Variables box", "Rows and Columns boxes (Frequencies)", "Covariates", "Split by"], ans: 1, exp: "They go into the Rows and Columns of the Contingency Tables menu." },
    { text: "What is the symbol for Chi-Square?", options: ["r²", "R²", "χ² (Chi-squared)", "t²"], ans: 2, exp: "The Greek letter Chi squared." },
    { text: "A 3x4 contingency table has how many degrees of freedom?", options: ["12", "7", "6", "2"], ans: 2, exp: "(3 - 1) * (4 - 1) = 2 * 3 = 6." },
    { text: "If Chi-Square calculation results in a large value, the p-value will be:", options: ["Large", "Small", "Zero exactly", "Negative"], ans: 1, exp: "A massive test statistic pushes far into the tail, resulting in a tiny probability (p-value)." },
    { text: "True or False: Test of Independence tells you the strength of the relationship.", options: ["True", "False, it only indicates if an association exists", "True, if p=0", "False, it tests means"], ans: 1, exp: "Chi-square only tests for presence/significance. Measures like Cramer's V test strength." },
    { text: "The sum of all observed frequencies must equal:", options: ["100", "The sum of all expected frequencies", "Zero", "Alpha"], ans: 1, exp: "Total N for observed counts always equals Total N for expected counts." }
];

// Combine all modules
questions.push(...l10, ...l11, ...l12, ...l13, ...l14, ...l15);

// Add meta tags dynamically
questions.forEach((q, index) => {
    let lessonNum = 10 + Math.floor(index / 30);
    q.meta = `Lesson ${lessonNum} — Q${index + 1}`;
});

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
    document.getElementById("total-score-display").innerText = questions.length;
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
            <ul class="option-list">
    `;

    q.options.forEach((opt, idx) => {
        let cssClass = "";
        if (lockedQuestions[currentIndex]) {
            if (idx === q.ans) cssClass = "correct";
            else if (userAnswers[currentIndex] === idx) cssClass = "wrong";
        } else if (userAnswers[currentIndex] === idx) {
            cssClass = "selected";
        }
        html += `<li class="option-item ${cssClass}" onclick="selectOption(${idx})">${opt}</li>`;
    });

    html += `</ul>`;

    let feedbackClass = "";
    let feedbackText = "";
    if (lockedQuestions[currentIndex]) {
        feedbackClass = "visible " + (isUserCorrect(currentIndex) ? "correct-style" : "wrong-style");
        feedbackText = `<strong>Rationale Strategy:</strong> ${q.exp}`;
    }
    html += `<div class="feedback-box ${feedbackClass}" id="feedback-panel">${feedbackText}</div></div>`;
    
    container.innerHTML = html;
}

function selectOption(idx) {
    if (lockedQuestions[currentIndex]) return;
    userAnswers[currentIndex] = idx;
    lockedQuestions[currentIndex] = true;
    
    if (idx === questions[currentIndex].ans) {
        score++;
    }
    renderQuestion();
}

function isUserCorrect(qIdx) {
    return userAnswers[qIdx] === questions[qIdx].ans;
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
