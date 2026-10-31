import { Project } from "@/types";
import { SOCIAL_LINKS } from "@/lib/constants";

// TODO: replace `demo`/`github` placeholders with each project's real repo/live URL.
export const projects: Project[] = [
  {
    id: "twin-hull-bathymetry-asv",
    title: "Twin-Hull Bathymetry ASV",
    tagline: "An autonomous surface vessel that maps the floor with fore and aft sonar",
    shortDescription:
      "Twin-hull autonomous surface vehicle that fuses sonar depth, GPS, and heading into geotagged soundings. Built for BCSE425L Robotic Perception.",
    fullDescription:
      "Designed a twin-hull autonomous surface vehicle for bathymetric mapping as part of the BCSE425L Robotic Perception course. Fore and aft sonar cones range to the floor beneath the vessel, and each depth reading is combined with GPS position and heading to produce geotagged soundings. Modeled the vessel's operating scene, with dimensions estimated from photos of the prototype.",
    techStack: ["Sonar", "GPS", "Sensor Fusion", "Robotic Perception", "Autonomous Surface Vehicle"],
    links: {},
    featured: true,
    image: "/projects/twin-hull-bathymetry-asv.webp",
  },
  {
    id: "audu-ai",
    title: "AuduAI — AI Meeting Assistant",
    tagline: "A multi-agent RAG pipeline that turns raw audio into verified meeting intelligence",
    shortDescription:
      "Full-stack AI meeting assistant with speaker-diarized transcripts, a Drafter → Critic → Finalizer multi-agent LLM pipeline, and a citation-grounded RAG chatbot.",
    fullDescription:
      'Built a full-stack AI meeting assistant that converts raw audio into speaker-diarized transcripts, structured summaries, action items, and topic segments, and lets users query the meeting in natural language. Engineered a multi-agent LLM pipeline (Drafter → Critic → Finalizer with GPT-4o-mini) that iteratively drafts, critiques, and refines meeting summaries against the transcript, surfacing an "AI-verified" accuracy badge in the UI. Designed "Ask Your Meeting," a RAG chatbot using OpenAI text-embedding-3-small and ChromaDB vector search to return citation-grounded answers tied to the exact speaker and timestamp. Implemented speaker-diarized transcription via Deepgram ASR and automated extraction of action items — task, owner, deadline, priority — from natural conversational phrasing.',
    techStack: [
      "Python",
      "FastAPI",
      "GPT-4o-mini",
      "Multi-Agent LLM Pipeline",
      "OpenAI Embeddings",
      "ChromaDB",
      "RAG",
      "Deepgram ASR",
      "Next.js",
    ],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: true,
  },
  {
    id: "satellite-rag",
    title: "Multimodal AI for Satellite Imagery Analysis",
    tagline: "A RAG-based geospatial intelligence platform for disaster response",
    shortDescription:
      "Computer vision + LLM platform that segments satellite imagery and answers natural-language questions about affected regions.",
    fullDescription:
      "Developed an AI-powered geospatial intelligence platform integrating computer vision and large language models to analyze multimodal satellite imagery, including large-scale Earth Observation datasets, for disaster response and infrastructure assessment. Built semantic segmentation pipelines using U-Net to extract roads, buildings, flood extents, and critical infrastructure, converting raw visual observations into structured geospatial knowledge. Engineered a Retrieval-Augmented Generation architecture with vector embeddings and semantic search, enabling users to query satellite imagery in natural language — identifying safe evacuation routes, blocked roads, and affected regions — through an intelligent conversational interface grounded in that structured knowledge.",
    techStack: ["Python", "PyTorch", "U-Net", "Computer Vision", "RAG", "Vector Embeddings", "LLMs"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: true,
  },
  {
    id: "feedback-sentiment",
    title: "AI Sentiment Analytics Platform for Student Feedback",
    tagline: 'An RPA-driven feedback pipeline with a custom "Understandability Score"',
    shortDescription:
      'Automated feedback collection and NLP sentiment analytics platform featuring a custom "UScore" metric and a token-efficient LLM pipeline.',
    fullDescription:
      "Developed an event-driven, cloud-based feedback analytics platform for MOOC learners using Next.js, UiPath RPA, Google Forms, Google Sheets, and the OpenAI and Gemini APIs. Automated the end-to-end feedback lifecycle with trigger-based bots that emailed feedback forms, collected responses, and ingested them into a structured database with zero manual intervention. Built an NLP-based sentiment analysis pipeline to classify feedback, surface emotional tone and intent, and extract actionable insights beyond flat statistics. Designed a novel metric — UScore (Understandability Score) — that evaluates a student's conceptual understanding from qualitative feedback text and generates context-aware, instructor-facing recommendations to help identify learning gaps. Engineered a token-efficient AI pipeline that processes only new or modified feedback via incremental updates, caching, and prompt engineering, reducing API requests, token usage, and operational cost while maintaining real-time analytics dashboards.",
    techStack: ["Next.js", "UiPath RPA", "OpenAI API", "Gemini API", "NLP", "Google Sheets API"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: true,
  },
  {
    id: "aws-attendance",
    title: "AWS-Based Automated Attendance Platform",
    tagline: "A serverless face-recognition pipeline for real-time classroom attendance",
    shortDescription:
      "Event-driven, serverless attendance system built on AWS Rekognition, Lambda, and API Gateway.",
    fullDescription:
      "Designed and built a cloud-native, event-driven attendance management platform on AWS. Classroom snapshots uploaded to S3 trigger a Lambda function that calls Rekognition to match faces against an indexed student collection, writing verified results to RDS via API Gateway. Implemented secure REST APIs, automated face recognition and attendance logging, and real-time report generation — eliminating manual attendance processes campus-wide. Debugged edge cases such as lighting variance and false negatives to improve real-time recognition reliability, and tested API endpoints and data flows with Postman to verify request and response integrity across the serverless pipeline.",
    techStack: ["AWS Rekognition", "AWS Lambda", "API Gateway", "S3", "RDS", "IAM", "REST APIs", "Postman"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: true,
  },
  {
    id: "uav-flight-controller",
    title: "Custom Flight Controller for Autonomous UAVs",
    tagline: "IMU/GPS sensor fusion and PID stabilization for autonomous flight",
    shortDescription:
      "Custom UAV flight controller with sensor fusion, PID-based stabilization, and autonomous waypoint navigation.",
    fullDescription:
      "Designed and developed a custom UAV flight controller integrating IMU, GPS, and onboard sensors. Implemented sensor fusion, PID-based flight stabilization, attitude estimation, and autonomous waypoint navigation. Developed embedded firmware for telemetry, real-time control, and autonomous flight operations.",
    techStack: ["IMU", "GPS", "Sensor Fusion", "PID Control", "Embedded Firmware", "C++"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: false,
  },
  {
    id: "rl-waypoint-navigation",
    title: "Reinforcement Learning Waypoint Navigation",
    tagline: "RL-trained autonomous navigation validated in a digital twin before hardware rollout",
    shortDescription:
      "Reinforcement learning framework for GPS waypoint navigation, trained in simulation and deployed on a Raspberry Pi robot.",
    fullDescription:
      "Developed a reinforcement learning framework for autonomous GPS waypoint navigation through reward-driven path optimization. Built a digital twin simulation environment to systematically train, test, and validate navigation policies before deployment, catching and debugging edge-case failures before hardware rollout. Deployed the trained model on a Raspberry Pi-based autonomous robot, confirming adaptive route optimization and that real-world behavior matched simulated test results.",
    techStack: ["Reinforcement Learning", "Digital Twin Simulation", "Raspberry Pi", "Python", "ROS"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: false,
  },
  {
    id: "pipeline-leak-robot",
    title: "Patent — Pipeline Gas Leakage Detection Robot",
    tagline: "A published patent for an autonomous industrial inspection robot",
    shortDescription:
      "GPS-guided autonomous robot for industrial pipeline inspection and gas leak detection — Indian Patent Application No. 202641075066.",
    fullDescription:
      "Designed and patented an autonomous robotic system for industrial pipeline inspection and gas leakage detection (Application No. 202641075066). Integrated GPS navigation, gas sensors, embedded controllers, and real-time monitoring software for autonomous inspection. Developed intelligent navigation, leak localization, and automated alert mechanisms for industrial safety applications. Gained hands-on experience with the end-to-end patent filing process — pitching the idea and technical merit to evaluators, preparing formal documentation, and collaborating cross-functionally with mentors and teammates.",
    techStack: ["GPS Navigation", "Gas Sensors", "Embedded Controllers", "Robotics"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: false,
  },
  {
    id: "solar-storm-prediction",
    title: "Hybrid ML Framework for Solar Storm Prediction",
    tagline: "Early-warning modeling on ISRO Aditya-L1 magnetometer data",
    shortDescription:
      "End-to-end ML pipeline forecasting solar storm events from ISRO's Aditya-L1 magnetometer dataset, certified by the Indian Space Academy.",
    fullDescription:
      "Designed and executed an end-to-end applied R&D pipeline for forecasting solar storm events using the ISRO Aditya-L1 Magnetometer Dataset, spanning data curation, modeling, and evaluation. Ran systematic experimentation cycles — anomaly detection, feature engineering, and predictive modeling — on large-scale, noisy time-series data, iterating on model design based on quantitative performance evaluation. Built a rigorous evaluation framework to benchmark model accuracy and reliability, translating findings into an early-warning framework to improve satellite operational safety.",
    techStack: ["Anomaly Detection", "Feature Engineering", "Time-Series Modeling", "Python"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: false,
  },
  {
    id: "xray-binary-classification",
    title: "ML Classification of X-ray Binary Systems",
    tagline: "Random Forest classification of neutron stars vs. black holes",
    shortDescription:
      "Random Forest classifier distinguishing neutron star and black hole X-ray binaries, evaluated with a full ML metrics suite.",
    fullDescription:
      "Built an end-to-end machine learning pipeline to classify neutron star versus black hole X-ray binary systems using AstroSat and XPoSat observational datasets, incorporating automated data preprocessing and feature engineering. Developed and optimized a Random Forest classifier using Scikit-learn with hyperparameter tuning and cross-validation, leveraging astrophysical feature extraction for robust scientific classification. Evaluated model performance using Accuracy, Precision, Recall, F1-score, ROC-AUC, Confusion Matrix, and feature importance analysis, enabling reproducible and scalable ML experimentation.",
    techStack: ["Random Forest", "Scikit-learn", "Python", "Hyperparameter Tuning", "Cross-Validation"],
    links: { github: SOCIAL_LINKS.github, demo: "#" },
    featured: false,
  },
];
