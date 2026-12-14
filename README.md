# NONMEM Learning Series

Interactive, browser-based tutorials on the ideas behind NONMEM, for population PK modellers.

**Live site:** https://ruichaoxu.github.io/NONMEMizer/

## Lessons

| # | Lesson | File |
|---|--------|------|
| 01 | It all starts with a straight line: from linear regression to NONMEM | `nonmem_straight_line.html` |
| 02 | Minimization Explorer: watch the optimizer fit a model | `nonmem_minimization_explorer.html` |
| 03 | Estimation Intuition: how FO, FOCE, Laplace and SAEM approximate the likelihood | `nonmem_estimation_intuition.html` |
| 04 | BLQ handling: Beal's methods M1–M7 | `nonmem_blq_tutorial.html` |

More lessons are on the way.

### Adding or reordering lessons

Lesson numbers aren't typed by hand. `series.js` holds the lesson order in one short list, and every page reads it to set its "Lesson 0X" label, the Previous/Next links, the order and numbers on the home page and the lesson count. To add or move a lesson, edit that list and upload `series.js`. The table above is the only place you still renumber by hand.

## Notes

- Everything runs in your browser. There's nothing to install.
- All example data are simulated, for teaching only. This isn't regulatory advice.
- NONMEM is a registered trademark of ICON plc. This project isn't affiliated with ICON.

## References

Each lesson lists its full references at the bottom of the page.

**Lesson 01: straight line to NONMEM**
- Wang Y. Derivation of various NONMEM estimation methods. *J Pharmacokinet Pharmacodyn.* 2007;34(5):575–593.
- Mould DR, Upton RN. Basic concepts in population modeling, simulation, and model-based drug development. *CPT Pharmacometrics Syst Pharmacol.* 2012;1(9):e6.
- Bauer RJ. NONMEM tutorial part I: description of commands and options, with simple examples of population analysis. *CPT Pharmacometrics Syst Pharmacol.* 2019;8(8):525–537.
- Bauer RJ. NONMEM tutorial part II: estimation methods and advanced examples. *CPT Pharmacometrics Syst Pharmacol.* 2019;8(8):538–556.
- Beal SL, Sheiner LB, Boeckmann AJ, Bauer RJ (eds). *NONMEM 7.5 Users Guides* (1989–2020). ICON plc, Gaithersburg, MD.

**Lesson 02: Minimization Explorer**
- NONMEM 7.5 Users Guides, Bauer 2019 (parts I and II) and Wang 2007, as above.
- Savic RM, Karlsson MO. Importance of shrinkage in empirical Bayes estimates for diagnostics: problems and solutions. *AAPS J.* 2009;11(3):558–569.
- Nocedal J, Wright SJ. *Numerical Optimization.* 2nd ed. Springer, New York; 2006.

**Lesson 03: Estimation Intuition**
- Wang 2007, Bauer 2019 (part II) and NONMEM 7.5 Users Guides, as above.
- Beal SL, Sheiner LB. Estimating population kinetics. *Crit Rev Biomed Eng.* 1982;8(3):195–222.
- Lindstrom MJ, Bates DM. Nonlinear mixed effects models for repeated measures data. *Biometrics.* 1990;46(3):673–687.
- Pinheiro JC, Bates DM. Approximations to the log-likelihood function in the nonlinear mixed-effects model. *J Comput Graph Stat.* 1995;4(1):12–35.
- Kuhn E, Lavielle M. Maximum likelihood estimation in nonlinear mixed effects models. *Comput Stat Data Anal.* 2005;49(4):1020–1038.
- Delyon B, Lavielle M, Moulines E. Convergence of a stochastic approximation version of the EM algorithm. *Ann Stat.* 1999;27(1):94–128.
- Tierney L, Kadane JB. Accurate approximations for posterior moments and marginal densities. *J Am Stat Assoc.* 1986;81(393):82–86.

**Lesson 04: BLQ handling**
- Beal SL. Ways to fit a PK model with some data below the quantification limit. *J Pharmacokinet Pharmacodyn.* 2001;28(5):481–504.
- Ahn JE, Karlsson MO, Dunne A, Ludden TM. Likelihood based approaches to handling data below the quantification limit using NONMEM VI. *J Pharmacokinet Pharmacodyn.* 2008;35(4):401–421. Erratum: 2010;37(3):305–308.
- Xu XS, Dunne A, Kimko H, Nandy P, Vermeulen A. Impact of low percentage of data below the quantification limit on parameter estimates of pharmacokinetic models. *J Pharmacokinet Pharmacodyn.* 2011;38(4):423–432.
- Bergstrand M, Karlsson MO. Handling data below the limit of quantification in mixed effect models. *AAPS J.* 2009;11(2):371–380.
- Keizer RJ, Jansen RS, Rosing H, et al. Incorporation of concentration data below the limit of quantification in population pharmacokinetic analyses. *Pharmacol Res Perspect.* 2015;3(2):e00131.
- U.S. Food and Drug Administration. *Population Pharmacokinetics: Guidance for Industry.* February 2022.
- NONMEM 7.5 Users Guides, as above.

---

Ruichao Xu · v1.4 · Dec. 2026
