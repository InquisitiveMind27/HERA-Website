# HERA – Human Embryo Recognition Assistant

**Developed by Anvita Gandhari**

## Project Overview

HERA is a research and educational platform designed to advance reproductive health education, empower women, reduce infertility stigma, and explore intelligent embryo classification.

The project combines computer vision, interactive 3D visualizations, fertility education, and uncertainty-aware machine learning.

## Live Website

https://hera-website-nine.vercel.app

## Key Features

- **Women's Health:** Educational resources addressing reproductive health and infertility stigma.
- **Fertility Education:** Simplified explanations of fertility, IVF procedures, and treatment costs.
- **3D Embryo Explorer:** Interactive visualizations of embryo development.
- **Research Studio:** Research findings, model visualizations, and example classifications.
- **Live Classifier:** Real-time embryo image classification with uncertainty-aware predictions.

## Scientific Innovation

HERA combines DINOv2 and DINOv3 vision models with adaptive regional localization to analyze both global embryo morphology and regional structural features.

The model recognizes five embryo categories:

1. Degenerated Embryo
2. Morula
3. Early Blastocyst
4. Blastocyst
5. Hatching Blastocyst

HERA can defer predictions when it is uncertain rather than forcing a classification.

## Research and Validation

The research utilized 2,440 de-identified day-five human embryo images from Massachusetts General Hospital.

A total of 220 training runs were conducted to investigate different model architectures and design choices.

| Evaluation Metric | Result |
|---|---:|
| Held-out test images | 366 |
| Overall classification accuracy | 62.30% |
| Macro F1 score | 0.6022 |
| Quadratic weighted kappa | 0.8579 |
| Within-one-class accuracy | 94.26% |
| Accuracy on retained predictions | 80.84% |
| Prediction coverage | 45.63% |

## Technologies Used

**Frontend**

- React
- TypeScript
- Vite
- Tailwind CSS
- Three.js

**Machine Learning Backend**

- Python
- PyTorch
- DINOv2
- DINOv3
- OpenCV
- FastAPI

**Deployment**

- Vercel

## Repository Scope

This repository contains the HERA website frontend. The trained machine-learning model and inference backend are deployed separately.

## Installation and Local Setup

### Prerequisites

- Node.js (compatible with the project's Vite version)
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/InquisitiveMind27/HERA-Website.git
cd HERA-Website
```

### Install dependencies

```bash
npm ci
```

### Configure the inference backend

Create a `.env.local` file in the project root and add:

```env
VITE_HERA_API_URL=https://hera-backend.vercel.app
```

### Run the website locally

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Build for production

```bash
npm run build
```

## Reproducibility

This repository contains the HERA website frontend. The live embryo classifier connects to a separately deployed Python inference backend. Recreating the frontend does not require retraining the machine-learning model.

Full independent reproduction of the machine-learning pipeline requires the backend source code, trained model weights, preprocessing configurations, training scripts, and authorized access to the research dataset.

## Responsible Use

HERA is intended for research and educational purposes only. It is not a clinically validated diagnostic tool and should not be used for embryo selection, implantation prediction, or medical decisions.

Users should not upload patient images or personally identifying information.

## Future Directions

- Validation using additional independent datasets.
- Collaboration with embryologists and fertility healthcare professionals.
- Investigation of embryo viability prediction.
- Improved accessibility and multilingual education.
- Further privacy and security improvements.

## Acknowledgments

I would like to thank Massachusetts General Hospital for making the de-identified embryo dataset available for research.

I am grateful to Dr. Hadi Shafiee of Harvard Medical School for his guidance on utilizing this dataset.

## Project Vision

A woman's worth should never be defined by her ability to conceive, and her access to reproductive knowledge should never depend on where she lives or what she can afford.
