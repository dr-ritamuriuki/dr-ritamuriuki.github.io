/*
  EDIT THIS FILE TO CHANGE THE PORTFOLIO.
  Everything shown on the page comes from this object. index.html does not need editing.

  Levels for skills: "Expert", "Advanced", "Working". Check each one before sharing.
  Add a photo: put it beside index.html and set profile.image (e.g. "images/rita.jpg").
  Add a CV: upload the PDF and set profile.cv to its file name; the Download CV buttons appear.
  Add email, phone and LinkedIn under contact; the placeholders disappear.
  Add repo: "https://github.com/..." to a project to show a View code button.
*/
window.PORTFOLIO = {

  profile: {
    name: "Dr. Rita Muriuki",
    initials: "RM",
    headline: "PhD Computational Life Scientist: Protein Binder Design, Genomics and Structural Biology",
    target: "Life-Science Task Designer and AI Model Evaluator",
    image: "images/rita.jpg",
    imageAlt: "Portrait of Dr. Rita Muriuki in a black blazer",
    cv: "Dr_Rita_Muriuki_Resume.pdf",
    summary: [
      "PhD Computational Life Scientist with 10 years of experience analysing experimental genomic, transcriptomic and structural biology data across KEMRI, APHRC, WHO Kenya and ILRI, supported by hands-on wet-lab experience. My doctoral research built a closed-loop, machine-learning-guided framework for designing and experimentally validating conformation-specific protein binders. Skilled in building production-grade Python and containerised pipelines for NGS analysis, pathogen genomics, phylogenetics and biostatistics on HPC systems.",
      "Experienced in designing multi-step computational challenges with reference solutions, verifiable answer keys and automated scoring, packaged to run reproducibly in offline environments, and in independently validating the reasoning, code and results of others. Currently a Lecturer at Kenyatta University, with hands-on AI experience from building machine-learning models for protein binder design and specificity prediction and applying statistical learning to population health data."
    ]
  },

  stats: [
    { value: "10", label: "years in bioinformatics and genomic data science" },
    { value: "5", label: "institutions: KEMRI, APHRC, WHO Kenya, ILRI, Kenyatta University" },
    { value: "3", label: "degrees in bioinformatics and computational biology" },
    { value: "11", label: "certifications, memberships and fellowships" }
  ],

  leads: {
    focus: "Four areas that run through the doctoral work, the institutional roles and the teaching.",
    roles: "Eight roles across AI training and evaluation, protein binder design, genomics, data science, scientific software and teaching. Each one is supported by work listed on this page.",
    experience: "Research institutes, a UN agency, an international NGO and a university, almost all of it computational.",
    certifications: "Eight certifications, two professional memberships and one fellowship, newest first, followed by the certifications I plan to take next."
  },

  researchFocus: [
    {
      title: "Nanobody discovery, bench to ranking",
      text: "Phage display panning with alternating conformational selection, ELISA screening and SPR validation at the bench, feeding a pipeline that ranks state-specific binders.",
      evidence: "PhD thesis on conformation-specific nanobodies against a viral fusion protein; MSc dissertation on phage display screening data."
    },
    {
      title: "Pathogen genomics and genomic surveillance",
      text: "From raw NGS reads to lineages, mutations and transmission clusters, for malaria, HIV and national surveillance programmes.",
      evidence: "NGS processing and phylogenetics at KEMRI; national genomic surveillance pipelines at WHO Kenya."
    },
    {
      title: "Validation and objective grading",
      text: "Checking scientific reasoning, code, intermediate outputs and final answers, and writing criteria that anyone can apply the same way.",
      evidence: "Grading criteria for partner-lab deliverables at WHO Kenya; automated and semi-automated grading at ILRI."
    },
    {
      title: "Reproducible pipelines for isolated environments",
      text: "Containerised workflows with bundled dependencies, synthetic inputs and documented expected outputs, so they run the same offline.",
      evidence: "Snakemake and Docker at KEMRI; network-isolated pipelines at WHO Kenya and ILRI; Nextflow/nf-core training."
    }
  ],

  aiEvaluation: {
    intro: "Much of my recent work is the work AI training and evaluation teams need in the life sciences: writing realistic multi-step computational tasks, fixing what a correct answer looks like, and grading answers against criteria that leave no room for interpretation.",
    items: [
      { icon: "book", title: "Expert task design", text: "Design multi-step computational life-science tasks with realistic input datasets, stated constraints and exact expected deliverables, each self-contained and executable in a sandbox.", evidence: "Senior Bioinformatics Scientist, ILRI; Computational Biology Consultant, WHO Kenya." },
      { icon: "check", title: "Objective grading criteria", text: "Write automated and semi-automated grading criteria that check scientific validity, reproducibility and methodological fit, not only the final number.", evidence: "Grading for computational evaluations at ILRI; quality-check criteria for partner-lab deliverables at WHO Kenya." },
      { icon: "target", title: "Answer and reasoning verification", text: "Independently verify scientific reasoning, code correctness, intermediate outputs and final answers, including variant frequencies and phylogenetic interpretations.", evidence: "Cross-team code review and output verification at ILRI; validation of regional genomic epidemiology reports at WHO Kenya." },
      { icon: "code", title: "Sandboxed, network-isolated execution", text: "Package every task so it runs without network access: bundled dependencies, synthetic inputs, clear input and output specifications, and documented expected outputs.", evidence: "Containerised pipelines at ILRI and WHO Kenya; Docker and Singularity." }
    ],
    domains: [
      { group: "Protein binder and antibody discovery", icon: "flask", items: ["Machine-learning-guided protein design", "Antibody and nanobody discovery", "Phage display screening analysis", "Binder specificity prediction", "Sequence-structure features", "Design-test-learn loops"] },
      { group: "Genomics and bioinformatics", icon: "dna", items: ["NGS quality control and read processing", "Read alignment", "Variant calling and annotation", "Genome assembly", "Taxonomic classification and contamination screening", "Pathogen genomics", "Genomic surveillance and lineage assignment", "Transcriptomics"] },
      { group: "Evolution and epidemiology", icon: "trend", items: ["Phylogenetics (maximum likelihood and Bayesian)", "Transmission cluster analysis", "Genetic diversity", "Genomic epidemiology", "Variant frequency estimation"] },
      { group: "Statistics and data science", icon: "chart", items: ["Biostatistics", "Regression modelling", "Clustering", "Dimensionality reduction", "Sensitivity analysis", "Data harmonisation and cleaning", "Data visualisation"] },
      { group: "Scientific software", icon: "code", items: ["Python and scientific Python", "R", "Bash and Linux", "SQL", "Code review and debugging", "Workflow managers (Nextflow, Snakemake)", "Containers (Docker, Singularity)", "HPC and Slurm"] },
      { group: "Related disciplines", icon: "flask", items: ["Structural biology", "Protein engineering", "Biomaterials and biomolecular structure", "Molecular biology and microbiology", "Population health research", "Livestock and One Health genomics", "Reproducible research", "Assessment design in computational biology"] }
    ]
  },

  targetRoles: [
    {
      title: "AI Trainer and Expert Evaluator, Computational Biology",
      area: "AI",
      points: ["Write and verify expert multi-step computational biology tasks", "Grade model answers against objective criteria", "Review generated code and intermediate outputs for scientific soundness"],
      evidence: "Task design, grading criteria and output verification at ILRI and WHO Kenya."
    },
    {
      title: "Senior Bioinformatics Scientist",
      area: "Genomics",
      points: ["Lead genomic analyses from raw reads to interpretation", "Review and validate team outputs", "Mentor junior bioinformaticians"],
      evidence: "Senior Bioinformatics Scientist at ILRI; Bioinformatics Analyst at KEMRI."
    },
    {
      title: "Genomic Surveillance and Epidemiology Analyst",
      area: "Genomics",
      points: ["Sequence QC, lineage assignment and mutation profiling", "Variant frequency estimation", "Phylogenetic interpretation for public-health reports"],
      evidence: "WHO Kenya surveillance pipelines; KEMRI malaria and HIV surveillance."
    },
    {
      title: "Research Scientist, Protein Binder Design and Biomaterials",
      area: "Protein design",
      points: ["Machine-learning-guided design of antibodies, nanobodies and other binders", "Analysis of display screening and binding data", "Closing the loop between computational design and laboratory validation"],
      evidence: "PhD on ML-guided, conformation-specific binder design with experimental validation; MSc on nanobody phage display analysis."
    },
    {
      title: "Bioinformatics Pipeline Engineer",
      area: "Software",
      points: ["Nextflow and Snakemake workflows", "Containerised, portable environments", "HPC scheduling and resource tuning"],
      evidence: "Snakemake and Docker at KEMRI; HPC optimisation with ILRI's HPC team; nf-core training."
    },
    {
      title: "Genomic Data Scientist",
      area: "Data",
      points: ["Harmonise heterogeneous biological datasets", "Statistical and machine-learning modelling", "Dashboards and stakeholder reporting"],
      evidence: "Data Scientist (Genomics) at APHRC."
    },
    {
      title: "Scientific Task and Benchmark Designer",
      area: "AI",
      points: ["Build self-contained benchmark tasks with expected outputs", "Bundle data and dependencies for offline execution", "Document tolerances and grading rules"],
      evidence: "Pipeline evaluations at ILRI; bounded analytical tasks for partner labs at WHO Kenya."
    },
    {
      title: "Lecturer and Training Lead, Bioinformatics",
      area: "Teaching",
      points: ["Teach bioinformatics and scientific programming", "Design practicals and assessment criteria", "Run workflow training for laboratory staff"],
      evidence: "Lecturer at Kenyatta University; training at WHO Kenya, APHRC and ILRI."
    }
  ],

  /* Preprints with a DOI. Add the journal version when one exists. */
  publications: {
    lede: "Deposited on figshare under a CC BY 4.0 licence, each with a DOI. Both are open access \u2014 read them here or on figshare.",
    items: [
      { title: "Transparent triage of nanobody candidates: three open-source tools for enrichment ranking, developability screening and binding-kinetics fitting",
        venue: "Preprint, figshare",
        year: "2026",
        doi: "10.6084/m9.figshare.35306920",
        url: "https://doi.org/10.6084/m9.figshare.35306920",
        pdf: "papers/Muriuki_2026_nanobody_triage_software.pdf",
        text: "A software paper describing nbrank, devscreen and bkfit, benchmarked on simulated campaigns with known ground truth." },
      { title: "What a benchmark must do before its score means anything: evaluating automated agents on computational biology workflows",
        venue: "Preprint, figshare",
        year: "2026",
        doi: "10.6084/m9.figshare.35306947",
        url: "https://doi.org/10.6084/m9.figshare.35306947",
        pdf: "papers/Muriuki_2026_evaluating_compbio_agents.pdf",
        text: "Four construction properties a benchmark needs before its score supports a claim about competence, with recommendations for benchmark authors." }
    ]
  },

  /* Open-source repositories. Each one is tested in CI and reproduces its own
     figures from a single command. Add or remove entries freely. */
  software: {
    lede: "Twelve open-source packages, each with a test suite that runs in continuous integration on Python 3.10 to 3.12 and figures that regenerate from one command. Every one reports the reasoning behind its output, not just a score.",
    repos: [
      { name: "nanobody-binder-ranking", pkg: "nbrank", area: "Protein design",
        text: "Ranks clones from phage display selection counts with ten weighted rules and two penalties, each recording whether it fired.",
        result: "ROC AUC 0.830 \u00b1 0.031 against 0.772 for enrichment alone.",
        repo: "https://github.com/dr-ritamuriuki/nanobody-binder-ranking" },
      { name: "nanobody-developability-screen", pkg: "devscreen", area: "Protein design",
        text: "Screens candidate sequences for nine liability motifs weighted by whether they fall in a CDR or in framework, with isoelectric point computed by bisection.",
        result: "On a panel of 40: 8 progress, 14 engineer, 18 deprioritise.",
        repo: "https://github.com/dr-ritamuriuki/nanobody-developability-screen" },
      { name: "antibody-numbering-tools", pkg: "abnum", area: "Protein design",
        text: "IMGT numbering by transfer from a numbered reference, region delimitation in IMGT and Kabat, germline assignment and VHH hallmark detection.",
        result: "Numbering verified against the conserved cysteines at IMGT 23 and 104.",
        repo: "https://github.com/dr-ritamuriuki/antibody-numbering-tools" },
      { name: "phage-display-enrichment", pkg: "pdenrich", area: "Protein design",
        text: "Position-specific enrichment matrices and amplification-jackpot detection from selection-round sequencing.",
        result: "Scores variants the selection never showed at AUC 0.832, where a per-variant ratio is undefined.",
        repo: "https://github.com/dr-ritamuriuki/phage-display-enrichment" },
      { name: "binding-kinetics-fitting", pkg: "bkfit", area: "Protein design",
        text: "Global 1:1 Langmuir fitting across a concentration series, with bootstrap intervals and six checks that refuse fits the experiment cannot support.",
        result: "Recovers the dissociation constant within 1.2%, and flags a converged fit wrong by four orders of magnitude.",
        repo: "https://github.com/dr-ritamuriuki/binding-kinetics-fitting" },
      { name: "agentic-task-harness", pkg: "ath", area: "Task design and evaluation",
        text: "Computational biology tasks with generated answer keys, weighted graders and checksummed offline bundles.",
        result: "Catches a hardcoded submission that scores 100% and voids it.",
        repo: "https://github.com/dr-ritamuriuki/agentic-task-harness" },
      { name: "genomic-surveillance-toolkit", pkg: "gstk", area: "Genomic surveillance",
        text: "Sequence QC gates, marker-panel lineage calling with a support threshold, Wilson frequency intervals and single-linkage transmission clusters.",
        result: "Accuracy of calls 1.00 across five batches, with unassigned samples reported rather than forced.",
        repo: "https://github.com/dr-ritamuriuki/genomic-surveillance-toolkit" },
      { name: "ngs-qc-pipeline", pkg: "ngsqc", area: "Genomic surveillance",
        text: "Read-level quality metrics, trimming and six QC gates, with every discarded read accounted for and the counts asserted to reconcile.",
        result: "Trimming doubles Q30 on a degraded run, at the cost of 55% of bases \u2014 reported, not hidden.",
        repo: "https://github.com/dr-ritamuriuki/ngs-qc-pipeline" },
      { name: "rnaseq-differential-expression", pkg: "rnadge", area: "Functional genomics",
        text: "Median-of-ratios normalisation, Welch testing on log counts and Benjamini-Hochberg correction applied across tested genes only.",
        result: "Total-count normalisation makes 1,022 false positives where median-of-ratios makes 9.",
        repo: "https://github.com/dr-ritamuriuki/rnaseq-differential-expression" },
      { name: "cohort-data-harmonisation", pkg: "coharm", area: "Data science",
        text: "Schema-driven harmonisation of multi-site cohort data, with a provenance record naming every value coerced, recoded or dropped.",
        result: "Mean weight agrees to 0.25 kg across three sites after converting one from pounds.",
        repo: "https://github.com/dr-ritamuriuki/cohort-data-harmonisation" },
      { name: "biostatistics-toolkit", pkg: "biostat", area: "Data science",
        text: "Effect sizes with intervals, power and sample size, Kaplan-Meier estimation and the log-rank test.",
        result: "Reproduces Cohen's published sample sizes exactly; interval coverage 94.6% against a nominal 95%.",
        repo: "https://github.com/dr-ritamuriuki/biostatistics-toolkit" },
      { name: "dr-ritamuriuki.github.io", pkg: "portfolio", area: "Data science",
        text: "The source of this site: a single data file driving the layout, published from the same repository.",
        result: "Live at dr-ritamuriuki.github.io.",
        repo: "https://github.com/dr-ritamuriuki/dr-ritamuriuki.github.io" }
    ]
  },

  projects: [
    {
      title: "Machine-Learning-Guided Design and Experimental Validation of Conformation-Specific Protein Binders",
      repo: "https://github.com/dr-ritamuriuki/nanobody-binder-ranking",
      area: "Protein design",
      period: "2021 to 2024",
      role: "Doctoral research, Maseno University",
      summary: "My doctoral thesis: a closed-loop framework for computationally driven antibody and binder discovery, built around nanobodies that bind one conformational state of a viral fusion protein. Panning and binding assays generate the data, and a Python pipeline ranks the candidates that go into the next round.",
      approach: [
        "Ran 3 to 4 rounds of phage display biopanning on MaxiSorp plates and Dynabeads M-280, alternating positive selection on the pre-fusion conformation with negative selection on the post-fusion conformation.",
        "Raised PBST wash stringency each round, eluted with glycine-HCl and rescued phage with M13KO7 helper phage in TG1 E. coli.",
        "Screened outputs by polyclonal and monoclonal phage ELISA, then expressed soluble hits in BL21(DE3) with periplasmic osmotic-shock extraction and HisTrap and Superdex purification on AKTA pure.",
        "Confirmed binding kinetics and state specificity by SPR on Biacore T200 and 8K with CM5 chips and by BLI on an Octet RED96e, with CD and DSF verifying each target's conformational integrity.",
        "Built a Python pipeline (Biopython, pandas, MMseqs2, FreeSASA, PyMOL) that clusters Illumina MiSeq reads from each selection round and combines NGS enrichment with modelled interface features.",
        "Ranked state-specific nanobodies on interpretable, rule-based features rather than a black-box score."
      ],
      outcomes: [
        "A closed-loop framework linking computational ranking directly to phage display, ELISA and SPR validation.",
        "State-specific nanobodies ranked on interpretable features, so every ranking can be explained.",
        "PhD in Computational Biology and Bioinformatics, Maseno University, 2024."
      ],
      skills: [
        { name: "Phage display biopanning", level: "Expert" },
        { name: "Phage ELISA screening", level: "Expert" },
        { name: "SPR (Biacore)", level: "Advanced" },
        { name: "BLI (Octet)", level: "Advanced" },
        { name: "Protein expression and purification", level: "Advanced" },
        { name: "MMseqs2", level: "Advanced" },
        { name: "FreeSASA", level: "Advanced" },
        { name: "Biopython", level: "Expert" },
        { name: "Python", level: "Expert" }
      ]
    },
    {
      title: "Nanobody Phage Display Screening Analysis and Binder Specificity Prediction",
      repo: "https://github.com/dr-ritamuriuki/nanobody-binder-ranking",
      area: "Protein design",
      period: "2016 to 2018",
      role: "MSc dissertation, Pwani University",
      summary: "My MSc dissertation: analysis of nanobody phage display screening data, and prediction of binder specificity from features that combine sequence and structure. It laid the groundwork for my doctoral work on binder design.",
      approach: [
        "Numbered nanobody sequences with ANARCI and assigned germlines with IgBLAST.",
        "Scored phage display enrichment across NGS selection rounds to identify candidate binders.",
        "Derived sequence and structure features for each nanobody.",
        "Built models that predict binder specificity from those features."
      ],
      outcomes: [
        "MSc in Bioinformatics, Pwani University, funded by an EANBiT fellowship."
      ],
      skills: [
        { name: "Phage display data analysis", level: "Advanced" },
        { name: "ANARCI", level: "Advanced" },
        { name: "IgBLAST", level: "Advanced" },
        { name: "Nanobody sequence analysis", level: "Advanced" },
        { name: "Sequence-structure features", level: "Advanced" },
        { name: "Specificity prediction", level: "Advanced" },
        { name: "scikit-learn", level: "Advanced" }
      ]
    },
    {
      title: "Containerised Evaluation Tasks for Network-Isolated Environments",
      repo: "https://github.com/dr-ritamuriuki/agentic-task-harness",
      area: "AI",
      period: "Sep 2023 to Dec 2025",
      role: "Senior Bioinformatics Scientist, ILRI",
      summary: "Self-contained computational tasks across genomics, transcriptomics and structural biology, built so any analyst or automated agent can run them in a sandbox with no network access and be graded objectively.",
      approach: [
        "Created realistic input datasets, constraints and expected deliverables for each multi-step task.",
        "Bundled every dependency and supplied synthetic input data so tasks run offline.",
        "Documented the exact expected outputs that grading checks against."
      ],
      outcomes: [
        "Tasks that are executable in sandboxed, network-isolated environments.",
        "A consistent basis for evaluating computational pipelines across project teams."
      ],
      skills: [
        { name: "Task design", level: "Expert" },
        { name: "Docker", level: "Expert" },
        { name: "Singularity", level: "Advanced" },
        { name: "Synthetic data generation", level: "Advanced" },
        { name: "Python", level: "Expert" }
      ]
    },
    {
      title: "Automated Grading Criteria for Computational Analyses",
      repo: "https://github.com/dr-ritamuriuki/agentic-task-harness",
      area: "AI",
      period: "Sep 2023 to Dec 2025",
      role: "Senior Bioinformatics Scientist, ILRI",
      summary: "Automated and semi-automated grading criteria that judge a computational analysis on scientific validity, reproducibility and methodological fit, alongside the final answer.",
      approach: [
        "Defined checks for scientific validity, reproducibility and appropriate method choice.",
        "Verified reasoning, code, intermediate outputs and final answers through systematic code review.",
        "Separated checks that can run automatically from those that need expert review."
      ],
      outcomes: [
        "Grading that different reviewers apply the same way.",
        "Independent validation of results across project teams."
      ],
      skills: [
        { name: "Rubric and grading design", level: "Expert" },
        { name: "Code review", level: "Expert" },
        { name: "Output verification", level: "Expert" },
        { name: "Bash", level: "Expert" }
      ]
    },
    {
      title: "Multi-Step Workflows Across Genomics, Transcriptomics and Structural Biology",
      area: "Genomics",
      period: "Sep 2023 to Dec 2025",
      role: "Senior Bioinformatics Scientist, ILRI",
      summary: "Design of multi-step computational analyses spanning three data types, with the HPC resources to run them at scale.",
      approach: [
        "Designed analysis workflows from data inspection through method selection to validated outputs.",
        "Worked with ILRI's HPC team to tune resource allocation for large genomic analyses on Slurm."
      ],
      outcomes: [
        "Large-scale genomic analyses run with better-matched compute resources.",
        "Junior bioinformaticians mentored in reproducible pipeline design and troubleshooting."
      ],
      skills: [
        { name: "Workflow design", level: "Expert" },
        { name: "Slurm", level: "Advanced" },
        { name: "Nextflow", level: "Advanced" },
        { name: "Transcriptomics", level: "Advanced" },
        { name: "Structural biology", level: "Working" }
      ]
    },
    {
      title: "National Genomic Surveillance Processing Pipeline",
      repo: "https://github.com/dr-ritamuriuki/genomic-surveillance-toolkit",
      area: "Genomics",
      period: "May 2021 to Feb 2023",
      role: "Computational Biology Consultant, WHO Kenya",
      summary: "Automated Python pipelines that process genomic surveillance data from national reference laboratories into quality-checked lineages and mutation profiles for regional reports.",
      approach: [
        "Automated sequence quality assessment, lineage assignment and mutation profiling.",
        "Validated variant frequency estimates and phylogenetic interpretations before reports went out.",
        "Packaged the pipelines with bundled dependencies and clear input and output specifications for isolated environments."
      ],
      outcomes: [
        "Validated outputs for regional genomic epidemiology reports.",
        "Standardised workflows that partner laboratories could run themselves."
      ],
      skills: [
        { name: "Python", level: "Expert" },
        { name: "Genomic surveillance", level: "Expert" },
        { name: "Lineage assignment", level: "Advanced" },
        { name: "TreeTime", level: "Advanced" },
        { name: "IQ-TREE", level: "Advanced" }
      ]
    },
    {
      title: "Bounded Analytical Tasks and QC Criteria for Partner Laboratories",
      area: "AI",
      period: "May 2021 to Feb 2023",
      role: "Computational Biology Consultant, WHO Kenya",
      summary: "Complex research workflows turned into bounded, objectively verifiable tasks for partner institutions with very different computing capacity, with quality checks on what they submitted.",
      approach: [
        "Broke research workflows into bounded tasks with a verifiable answer.",
        "Wrote grading and quality-check criteria, including reproducibility checks and output validation.",
        "Produced documentation and training materials for running the workflows in resource-limited settings."
      ],
      outcomes: [
        "Partner-lab deliverables checked against one standard.",
        "Laboratory staff trained to run standardised bioinformatics workflows."
      ],
      skills: [
        { name: "Task decomposition", level: "Expert" },
        { name: "Quality-check criteria", level: "Expert" },
        { name: "Technical training", level: "Advanced" }
      ]
    },
    {
      title: "Harmonising East African Cohort Genomic Data",
      area: "Data",
      period: "Jan 2019 to Dec 2020",
      role: "Data Scientist (Genomics), APHRC",
      summary: "Multi-step workflows that clean, merge and transform genomic, phenotypic and demographic data from East African cohort studies into analysis-ready datasets.",
      approach: [
        "Wrote Python scripts to clean, merge and transform heterogeneous datasets.",
        "Documented each workflow end to end in Jupyter notebooks."
      ],
      outcomes: [
        "Analysis-ready datasets for population health genomics.",
        "Reproducible notebooks for knowledge transfer."
      ],
      skills: [
        { name: "pandas", level: "Expert" },
        { name: "NumPy", level: "Expert" },
        { name: "Jupyter", level: "Expert" },
        { name: "SQL", level: "Advanced" }
      ]
    },
    {
      title: "Statistical and Machine-Learning Analysis of Population Health Data",
      area: "Data",
      period: "Jan 2019 to Dec 2020",
      role: "Data Scientist (Genomics), APHRC",
      summary: "Regression, clustering and dimensionality reduction on large biological datasets, with each result cross-checked before publication.",
      approach: [
        "Applied regression, clustering and dimensionality reduction to find patterns.",
        "Validated assumptions and outputs with cross-checks, sensitivity analyses and reproducibility tests."
      ],
      outcomes: [
        "Results checked for robustness before publication."
      ],
      skills: [
        { name: "scikit-learn", level: "Advanced" },
        { name: "statsmodels", level: "Advanced" },
        { name: "Sensitivity analysis", level: "Advanced" },
        { name: "R", level: "Advanced" }
      ]
    },
    {
      title: "Stakeholder Dashboards for Genomic Research",
      area: "Data",
      period: "Jan 2019 to Dec 2020",
      role: "Data Scientist (Genomics), APHRC",
      summary: "Interactive visualisations and dashboards that report research findings to stakeholders.",
      approach: [
        "Built interactive dashboards with Plotly and static figures with Matplotlib and Seaborn."
      ],
      outcomes: [
        "Findings reported in a form non-specialist stakeholders could use."
      ],
      skills: [
        { name: "Plotly", level: "Advanced" },
        { name: "Matplotlib", level: "Expert" },
        { name: "Seaborn", level: "Advanced" }
      ]
    },
    {
      title: "Malaria and HIV Pathogen Genome Analysis",
      area: "Genomics",
      period: "Mar 2016 to Aug 2018",
      role: "Bioinformatics Analyst, KEMRI",
      summary: "Processing of raw NGS reads from malaria and HIV surveillance studies through to assembled, annotated genomes and SNP and indel calls.",
      approach: [
        "Ran quality control, adapter trimming and contamination screening on raw reads.",
        "Assembled genomes with reference-based and de novo approaches.",
        "Called SNPs and indels with GATK and BCFtools."
      ],
      outcomes: [
        "Analysis-ready genomes and variant sets for surveillance studies."
      ],
      skills: [
        { name: "FastQC and MultiQC", level: "Expert" },
        { name: "BWA", level: "Expert" },
        { name: "GATK", level: "Advanced" },
        { name: "BCFtools", level: "Expert" },
        { name: "SPAdes", level: "Advanced" },
        { name: "Kraken2", level: "Advanced" }
      ]
    },
    {
      title: "Phylogenetics of Transmission Clusters",
      area: "Genomics",
      period: "Mar 2016 to Aug 2018",
      role: "Bioinformatics Analyst, KEMRI",
      summary: "Maximum-likelihood and Bayesian phylogenetic analysis to characterise transmission clusters and genetic diversity in surveillance samples.",
      approach: [
        "Built maximum-likelihood and Bayesian phylogenies.",
        "Interpreted trees to identify transmission clusters and diversity."
      ],
      outcomes: [
        "Transmission clusters and genetic diversity characterised for surveillance studies."
      ],
      skills: [
        { name: "IQ-TREE", level: "Advanced" },
        { name: "Bayesian phylogenetics", level: "Advanced" },
        { name: "Genetic diversity analysis", level: "Advanced" }
      ]
    },
    {
      title: "Reproducible Snakemake and Docker Pipeline",
      area: "Software",
      period: "Mar 2016 to Aug 2018",
      role: "Bioinformatics Analyst, KEMRI",
      summary: "Containerised Snakemake pipelines with Python batch processing, so the same analysis runs on Linux workstations and HPC clusters.",
      approach: [
        "Built and maintained Snakemake pipelines containerised with Docker.",
        "Wrote Python scripts for batch processing and automatic QC summary reports.",
        "Tracked analysis provenance and sample databases in Git."
      ],
      outcomes: [
        "Portable pipelines across workstations and HPC clusters.",
        "Automated QC reports for every batch of samples."
      ],
      skills: [
        { name: "Snakemake", level: "Expert" },
        { name: "Docker", level: "Expert" },
        { name: "Git", level: "Expert" },
        { name: "Python", level: "Expert" }
      ]
    },
    {
      title: "Troubleshooting Failed Sequencing Runs",
      area: "Genomics",
      period: "Mar 2016 to Aug 2018",
      role: "Bioinformatics Analyst, KEMRI",
      summary: "Diagnosis of failed sequencing runs and inconsistent intermediate outputs, with each fix written into a standard operating procedure.",
      approach: [
        "Diagnosed low-coverage regions, PCR duplicates and reference misalignment.",
        "Documented each solution in an SOP."
      ],
      outcomes: [
        "SOPs that let the team resolve recurring failures quickly."
      ],
      skills: [
        { name: "SAMtools", level: "Expert" },
        { name: "BEDTools", level: "Advanced" },
        { name: "Troubleshooting", level: "Expert" }
      ]
    },
    {
      title: "Computational Biology Practicals and Assessment Design",
      area: "Teaching",
      period: "Jan 2026 to present",
      role: "Lecturer, Kenyatta University",
      summary: "Course materials and practicals in which students write and run code, interpret intermediate outputs and produce reproducible analyses, graded on reasoning as well as execution.",
      approach: [
        "Wrote practical exercises built around real computational tools and intermediate outputs.",
        "Designed assessment criteria that grade scientific reasoning and computational execution objectively."
      ],
      outcomes: [
        "Practicals in use in undergraduate and postgraduate bioinformatics courses.",
        "Contributions to the bioinformatics and computational life sciences curriculum."
      ],
      skills: [
        { name: "Assessment design", level: "Expert" },
        { name: "Python teaching", level: "Expert" },
        { name: "Curriculum development", level: "Advanced" }
      ]
    }
  ],

  experienceHighlights: [
    { icon: "flask", title: "Protein binder discovery", text: "Doctoral research on machine-learning-guided design of conformation-specific binders, validated in the laboratory in a closed loop." },
    { icon: "dna", title: "Genomics from reads to reports", text: "NGS processing, assembly, variant calling and phylogenetics for malaria, HIV and national genomic surveillance." },
    { icon: "check", title: "Task design and validation", text: "Realistic multi-step tasks with exact expected outputs and objective grading, run in network-isolated sandboxes." },
  ],

  experience: [
    {
      period: "January 2026 to present",
      title: "Lecturer",
      org: "Kenyatta University, Department of Biochemistry, Microbiology and Biotechnology, Nairobi",
      points: [
        "Teach undergraduate and postgraduate courses in computational biology, bioinformatics algorithms and scientific programming in Python.",
        "Supervise student research projects through data inspection, method selection, troubleshooting and synthesis of results.",
        "Write practicals in which students write and run code, interpret intermediate outputs and produce reproducible analyses.",
        "Design assessment criteria that grade scientific reasoning and computational execution objectively.",
        "Contribute to curriculum development for the bioinformatics and computational life sciences programmes."
      ]
    },
    {
      period: "September 2023 to December 2025",
      title: "Senior Bioinformatics Scientist",
      org: "International Livestock Research Institute (ILRI), Nairobi",
      points: [
        "Led the design of multi-step computational workflows across genomics, transcriptomics and structural biology datasets.",
        "Created realistic input datasets, constraints and expected deliverables for pipeline evaluations, each self-contained and executable in a sandbox.",
        "Independently validated reasoning, code, intermediate outputs and final answers across project teams.",
        "Designed automated and semi-automated grading criteria for scientific validity, reproducibility and method choice.",
        "Made every pipeline run in network-isolated environments by bundling dependencies, providing synthetic data and documenting exact expected outputs.",
        "Mentored junior bioinformaticians and worked with the HPC team to tune resources for large genomic analyses."
      ]
    },
    {
      period: "May 2021 to February 2023 (alongside PhD)",
      title: "Computational Biology Consultant",
      org: "World Health Organization (WHO), Kenya Country Office, Nairobi",
      points: [
        "Built automated Python pipelines for national genomic surveillance data: sequence QC, lineage assignment and mutation profiling.",
        "Turned research workflows into bounded, objectively verifiable tasks for partner institutions.",
        "Validated variant frequency estimates and phylogenetic interpretations for regional genomic epidemiology reports.",
        "Wrote grading and quality-check criteria for partner-lab deliverables, with reproducibility checks and output validation.",
        "Trained partner laboratory staff to run standardised workflows in resource-limited, network-isolated settings."
      ]
    },
    {
      period: "January 2019 to December 2020",
      title: "Data Scientist (Genomics)",
      org: "African Population and Health Research Center (APHRC), Nairobi",
      points: [
        "Designed workflows to harmonise and analyse genomic, phenotypic and demographic data from East African cohort studies.",
        "Applied regression, clustering and dimensionality reduction to large biological datasets.",
        "Validated outputs with cross-checks, sensitivity analyses and reproducibility tests before publication.",
        "Built Plotly and Matplotlib dashboards and documented analyses in Jupyter notebooks.",
        "Trained junior research staff in Python, Git and reproducible research."
      ]
    },
    {
      period: "March 2016 to August 2018 (alongside MSc)",
      title: "Bioinformatics Analyst",
      org: "Kenya Medical Research Institute (KEMRI), Nairobi",
      points: [
        "Processed raw NGS reads from malaria and HIV surveillance studies: QC, adapter trimming and contamination screening.",
        "Assembled and annotated pathogen genomes, and called SNPs and indels with GATK and BCFtools.",
        "Built Snakemake pipelines containerised with Docker for workstations and HPC clusters.",
        "Ran maximum-likelihood and Bayesian phylogenetics to characterise transmission clusters.",
        "Diagnosed failed runs (low coverage, PCR duplicates, reference misalignment) and documented fixes in SOPs."
      ]
    }
  ],

  skillGroups: [
    {
      title: "Wet lab: protein and display methods",
      skills: [
        { name: "Phage display biopanning", level: "Expert" },
        { name: "Polyclonal and monoclonal phage ELISA", level: "Expert" },
        { name: "Library rescue (M13KO7, TG1 E. coli)", level: "Advanced" },
        { name: "Soluble expression in BL21(DE3)", level: "Advanced" },
        { name: "Periplasmic osmotic-shock extraction", level: "Advanced" },
        { name: "HisTrap Ni-NTA and Superdex SEC (AKTA pure)", level: "Advanced" },
        { name: "SPR (Biacore T200 / 8K, CM5 chips)", level: "Advanced" },
        { name: "BLI (Octet RED96e)", level: "Advanced" },
        { name: "Epitope binning", level: "Working" },
        { name: "CD and DSF conformational QC", level: "Advanced" },
        { name: "NGS library prep (AMPure XP, Qubit, Bioanalyzer, MiSeq)", level: "Advanced" },
        { name: "Binder specificity prediction", level: "Advanced" },
        { name: "MMseqs2", level: "Advanced" },
        { name: "FreeSASA", level: "Advanced" },
        { name: "ANARCI and IgBLAST", level: "Advanced" },
        { name: "Interpretable rule-based ranking", level: "Expert" }
      ]
    },
    {
      title: "Sequencing QC and read preprocessing",
      skills: [
        { name: "FastQC", level: "Expert" },
        { name: "MultiQC", level: "Expert" },
        { name: "fastp", level: "Advanced" },
        { name: "Trimmomatic", level: "Advanced" },
        { name: "Cutadapt", level: "Advanced" },
        { name: "Kraken2", level: "Advanced" },
        { name: "Picard MarkDuplicates", level: "Advanced" },
        { name: "Qualimap", level: "Working" }
      ]
    },
    {
      title: "Alignment and variant calling",
      skills: [
        { name: "BWA", level: "Expert" },
        { name: "Bowtie2", level: "Advanced" },
        { name: "Minimap2", level: "Advanced" },
        { name: "SAMtools", level: "Expert" },
        { name: "BCFtools", level: "Expert" },
        { name: "GATK", level: "Advanced" },
        { name: "BEDTools", level: "Advanced" },
        { name: "IGV", level: "Advanced" },
        { name: "VCF filtering and QC", level: "Expert" }
      ]
    },
    {
      title: "Assembly and annotation",
      skills: [
        { name: "SPAdes", level: "Advanced" },
        { name: "QUAST", level: "Advanced" },
        { name: "Reference-based consensus assembly", level: "Expert" },
        { name: "VEP", level: "Advanced" },
        { name: "ANNOVAR", level: "Working" },
        { name: "SnpEff", level: "Working" }
      ]
    },
    {
      title: "Phylogenetics and genomic surveillance",
      skills: [
        { name: "IQ-TREE", level: "Advanced" },
        { name: "TreeTime", level: "Advanced" },
        { name: "MAFFT", level: "Advanced" },
        { name: "BEAST", level: "Working" },
        { name: "Pangolin", level: "Advanced" },
        { name: "Nextclade", level: "Advanced" },
        { name: "Nextstrain (Augur)", level: "Working" },
        { name: "iTOL and FigTree", level: "Advanced" },
        { name: "Lineage assignment", level: "Advanced" },
        { name: "Mutation profiling", level: "Expert" },
        { name: "Variant frequency estimation", level: "Expert" },
        { name: "Transmission cluster analysis", level: "Advanced" }
      ]
    },
    {
      title: "Functional genomics and structural biology",
      skills: [
        { name: "HISAT2 or STAR", level: "Working" },
        { name: "featureCounts", level: "Working" },
        { name: "Salmon", level: "Working" },
        { name: "DESeq2", level: "Advanced" },
        { name: "edgeR", level: "Working" },
        { name: "Biopython PDB", level: "Working" },
        { name: "PyMOL", level: "Advanced" }
      ]
    },
    {
      title: "Statistics and machine learning",
      skills: [
        { name: "Biostatistics", level: "Advanced" },
        { name: "Regression modelling", level: "Advanced" },
        { name: "Hypothesis testing", level: "Advanced" },
        { name: "Clustering", level: "Advanced" },
        { name: "PCA and dimensionality reduction", level: "Advanced" },
        { name: "Sensitivity analysis", level: "Advanced" },
        { name: "Cross-validation", level: "Advanced" },
        { name: "scikit-learn", level: "Advanced" },
        { name: "statsmodels", level: "Advanced" },
        { name: "SciPy stats", level: "Advanced" },
        { name: "XGBoost", level: "Advanced" },
        { name: "Feature engineering", level: "Expert" }
      ]
    },
    {
      title: "Data handling and visualisation",
      skills: [
        { name: "Data cleaning and harmonisation", level: "Expert" },
        { name: "pandas", level: "Expert" },
        { name: "SQL", level: "Advanced" },
        { name: "Matplotlib", level: "Expert" },
        { name: "Seaborn", level: "Advanced" },
        { name: "Plotly dashboards", level: "Advanced" },
        { name: "ggplot2", level: "Advanced" },
        { name: "NCBI, ENA and GISAID data", level: "Advanced" }
      ]
    },
    {
      title: "Programming",
      skills: [
        { name: "Python", level: "Expert" },
        { name: "NumPy", level: "Expert" },
        { name: "Biopython", level: "Expert" },
        { name: "pysam", level: "Advanced" },
        { name: "Bash and shell scripting", level: "Expert" },
        { name: "R (dplyr, tidyverse)", level: "Advanced" },
        { name: "Bioconductor", level: "Working" },
        { name: "awk and sed", level: "Advanced" },
        { name: "pytest", level: "Advanced" },
        { name: "Python packaging", level: "Advanced" },
        { name: "GitHub Actions CI", level: "Working" },
        { name: "Ruff and type hints", level: "Working" }
      ]
    },
    {
      title: "Workflows, containers and HPC",
      skills: [
        { name: "Snakemake", level: "Expert" },
        { name: "Nextflow", level: "Advanced" },
        { name: "nf-core pipelines", level: "Advanced" },
        { name: "Docker", level: "Expert" },
        { name: "Singularity / Apptainer", level: "Advanced" },
        { name: "Conda and Mamba", level: "Expert" },
        { name: "Slurm", level: "Advanced" },
        { name: "Linux administration", level: "Advanced" },
        { name: "HPC resource tuning", level: "Advanced" },
        { name: "Network-isolated deployment", level: "Expert" }
      ]
    },
    {
      title: "Reproducibility and collaboration",
      skills: [
        { name: "Git", level: "Expert" },
        { name: "GitHub (branching, pull requests, review)", level: "Expert" },
        { name: "Jupyter", level: "Expert" },
        { name: "R Markdown", level: "Advanced" },
        { name: "Provenance tracking", level: "Advanced" },
        { name: "SOP writing", level: "Expert" },
        { name: "Pinned environments and lock files", level: "Advanced" }
      ]
    },
    {
      title: "AI training and evaluation",
      skills: [
        { name: "Multi-step task design", level: "Expert" },
        { name: "Objective grading criteria", level: "Expert" },
        { name: "Rubric writing", level: "Expert" },
        { name: "Answer and reasoning verification", level: "Expert" },
        { name: "Code review", level: "Expert" },
        { name: "Intermediate output checks", level: "Expert" },
        { name: "Synthetic test data", level: "Advanced" },
        { name: "Sandboxed task packaging", level: "Expert" }
      ]
    },
    {
      title: "Teaching, leadership and communication",
      skills: [
        { name: "Bioinformatics teaching", level: "Expert" },
        { name: "Assessment design", level: "Expert" },
        { name: "Curriculum development", level: "Advanced" },
        { name: "Student supervision", level: "Advanced" },
        { name: "Mentoring junior staff", level: "Expert" },
        { name: "Technical training for labs", level: "Expert" },
        { name: "Scientific writing", level: "Advanced" },
        { name: "Stakeholder reporting", level: "Advanced" }
      ]
    }
  ],

  certifications: {
    earned: [
      { year: "2026", name: "Bioinformatics Course Completion Certificate", issuer: "Wellcome Connecting Science, via FutureLearn" },
      { year: "2024", name: "Member of the Royal Society of Biology (MRSB)", issuer: "Royal Society of Biology" },
      { year: "2024", name: "Machine Learning Specialization", issuer: "DeepLearning.AI and Stanford University, via Coursera" },
      { year: "2023", name: "Nextflow / nf-core Pipeline Training Certificate", issuer: "Wellcome Connecting Science and the nf-core community" },
      { year: "2021", name: "EMBL-EBI Bioinformatics Training Course", issuer: "European Bioinformatics Institute (EMBL-EBI)" },
      { year: "2020", name: "PCAP: Certified Associate in Python Programming", issuer: "Python Institute" },
      { year: "2020", name: "Python for Genomic Data Science", issuer: "Johns Hopkins University, via Coursera" },
      { year: "2019", name: "Genomic Data Science Specialization", issuer: "Johns Hopkins University, via Coursera" },
      { year: "2018", name: "Member, International Society for Computational Biology (ISCB)", issuer: "International Society for Computational Biology" },
      { year: "2018", name: "Good Clinical Practice (GCP) Certificate", issuer: "Clinical research ethics and good practice training" },
      { year: "2016", name: "EANBiT MSc Bioinformatics Fellowship (2016 to 2018)", issuer: "Eastern Africa Network for Bioinformatics Training" }
    ],
    /* Planned, not earned. Shown with a "Planned" label. Delete any you will not pursue;
       move one to "earned" with its year once you hold it. */
    next: [
      { name: "Certified Instructor", issuer: "The Carpentries", why: "Recognises your teaching of Python, Git and reproducible research." },
      { name: "Professional Certificate in Data Analysis for Life Sciences", issuer: "HarvardX, via edX", why: "Backs the statistics and R work with a life-science credential." },
      { name: "Linux Foundation Certified System Administrator (LFCS)", issuer: "The Linux Foundation", why: "Backs the HPC, Linux and isolated-environment work." },
      { name: "Introduction to Bioinformatics (IBT)", issuer: "H3ABioNet", why: "A pan-African credential that is well known to African genomics employers." }
    ]
  },

  education: [
    {
      title: "PhD in Computational Biology and Bioinformatics",
      when: "Maseno University, 2021 to 2024",
      text: "Thesis: Machine Learning-Guided Design and Experimental Validation of Conformation-Specific Protein Binders: A Closed-Loop Framework for Computationally Driven Antibody and Binder Discovery."
    },
    {
      title: "MSc in Bioinformatics",
      when: "Pwani University, 2016 to 2018",
      text: "Dissertation: Nanobody Phage Display Screening Data Analysis and Binder Specificity Prediction Based on Sequence-Structure Features. Funded by an EANBiT fellowship."
    },
    {
      title: "BSc in Bioinformatics and Computational Biology (with IT)",
      when: "Kisii University, 2011 to 2014",
      text: "Foundations in molecular biology, programming and information technology."
    }
  ],

  languages: "English (native), Kiswahili (native), Spanish (fluent)",

  contact: {
    heading: "Open to AI evaluation, bioinformatics and genomic data science roles",
    email: "",
    phone: "",
    linkedin: "https://www.linkedin.com/in/rita-kendi-muriuki-8a1b34455/",
    linkedinLabel: "rita-kendi-muriuki",
    /* Fill these in as each profile goes live; empty ones are simply not shown. */
    github: "https://github.com/dr-ritamuriuki",
    githubLabel: "github.com/dr-ritamuriuki",
    orcid: "https://orcid.org/0009-0006-6752-0715",
    orcidLabel: "0009-0006-6752-0715",
    scholar: "",
    scholarLabel: "",
    figshare: "",
    figshareLabel: "",
    location: "Nairobi, Kenya",
    lead: "Open to roles in AI training and expert evaluation for the life sciences, bioinformatics, genomic surveillance and reproducible pipeline engineering. Get in touch about a task-design, validation or genomics problem."
  }
};
