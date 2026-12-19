export const workflow = [
  [
    "Dataset preparation",
    "Stratified image-level partitions: 1,708 training, 366 validation and 366 test images."
  ],
  [
    "Feature engineering",
    "Global DINOv3 and localized DINOv2 features; regional PCA and projected concatenation."
  ],
  [
    "Ablation studies",
    "Nine studies and 220 experimental run records; compare configurations on development data."
  ],
  [
    "Model selection",
    "Select the primary model using validation performance and freeze the model package."
  ],
  [
    "Calibration and uncertainty",
    "Fit temperature scaling and select the deferral policy on validation data; freeze both before testing."
  ],
  [
    "Explainability",
    "Evaluate branch sensitivity and deletion faithfulness on 25 class-balanced validation images."
  ],
  [
    "Held-out evaluation",
    "Evaluate the frozen system on 366 test images without refitting."
  ],
  [
    "Statistical analysis",
    "Use 10,000 paired image-level bootstrap resamples to estimate sampling uncertainty."
  ]
]
export const environments = [
  {
    "name": "Core research",
    "packages": [
      "torch",
      "torchvision",
      "numpy",
      "pandas",
      "matplotlib",
      "scikit-learn",
      "Pillow",
      "seaborn",
      "opencv-python",
      "transformers>=4.56.0,<5",
      "huggingface_hub",
      "safetensors",
      "timm",
      "einops"
    ]
  },
  {
    "name": "DINOv3",
    "packages": [
      "certifi==2026.11.20",
      "charset-normalizer==3.5.3",
      "filelock==4.2.4",
      "fsspec==2026.9.0",
      "hf-xet==1.8.2",
      "huggingface-hub==0.36.2",
      "idna==3.21",
      "jinja2==3.1.6",
      "lightning-utilities==0.15.3",
      "markupsafe==3.0.3",
      "mpmath==1.3.0",
      "networkx==3.6.1",
      "numpy==2.4.6",
      "nvidia-cublas-cu12==12.4.5.8",
      "nvidia-cuda-cupti-cu12==12.4.127",
      "nvidia-cuda-nvrtc-cu12==12.4.127",
      "nvidia-cuda-runtime-cu12==12.4.127",
      "nvidia-cudnn-cu12==9.1.0.70",
      "nvidia-cufft-cu12==11.2.1.3",
      "nvidia-curand-cu12==10.3.5.147",
      "nvidia-cusolver-cu12==11.6.1.9",
      "nvidia-cusparse-cu12==12.3.1.170",
      "nvidia-nccl-cu12==2.21.5",
      "nvidia-nvjitlink-cu12==12.4.127",
      "nvidia-nvtx-cu12==12.4.127",
      "packaging==26.4",
      "pandas==3.1.2",
      "pillow==13.0.0",
      "python-dateutil==4.0.0",
      "pyyaml==6.0.4",
      "regex==2026.12.8",
      "requests==2.34.2",
      "safetensors==0.8.0",
      "sympy==1.13.1",
      "termcolor==3.4.0",
      "tokenizers==0.22.2",
      "torch==2.5.1+cu124",
      "torchmetrics==1.7.4",
      "torchvision==0.20.1+cu124",
      "tqdm==4.70.1",
      "transformers==4.57.1",
      "triton==3.1.0",
      "typing-extensions==4.16.0",
      "tzdata==2026.6",
      "urllib3==2.8.0"
    ]
  },
  {
    "name": "MambaVision",
    "packages": [
      "annotated-doc==0.0.7",
      "annotated-types==0.8.0",
      "anyio==4.16.0",
      "certifi==2026.11.20",
      "charset-normalizer==3.5.3",
      "click==8.5.1",
      "einops==0.8.1",
      "filelock==4.2.4",
      "fsspec==2026.9.0",
      "h11==0.16.0",
      "hf-xet==1.8.2",
      "httpcore2==2.18.1",
      "httpx2==2.18.1",
      "huggingface-hub==0.36.2",
      "idna==3.21",
      "jinja2==3.1.6",
      "mamba-ssm @ https://github.com/state-spaces/mamba/releases/download/v2.2.4/mamba_ssm-2.2.4%2Bcu12torch2.5cxx11abiFALSE-cp311-cp311-linux_x86_64.whl",
      "mambavision==1.2.0",
      "markdown-it-py==4.3.0",
      "markupsafe==3.0.3",
      "mdurl==0.1.2",
      "mpmath==1.3.0",
      "networkx==3.6.1",
      "ninja==1.13.2",
      "numpy==2.4.6",
      "nvidia-cublas-cu12==12.4.5.8",
      "nvidia-cuda-cupti-cu12==12.4.127",
      "nvidia-cuda-nvrtc-cu12==12.4.127",
      "nvidia-cuda-runtime-cu12==12.4.127",
      "nvidia-cudnn-cu12==9.1.0.70",
      "nvidia-cufft-cu12==11.2.1.3",
      "nvidia-curand-cu12==10.3.5.147",
      "nvidia-cusolver-cu12==11.6.1.9",
      "nvidia-cusparse-cu12==12.3.1.170",
      "nvidia-nccl-cu12==2.21.5",
      "nvidia-nvjitlink-cu12==12.4.127",
      "nvidia-nvtx-cu12==12.4.127",
      "packaging==26.4",
      "pillow==11.1.0",
      "pydantic==2.14.4",
      "pydantic-core==2.50.5",
      "pygments==2.21.0",
      "pyyaml==6.0.4",
      "regex==2026.12.8",
      "requests==2.32.3",
      "rich==15.0.0",
      "safetensors==0.8.0",
      "setuptools==84.2.1",
      "shellingham==1.5.4",
      "sympy==1.13.1",
      "timm==1.0.15",
      "tokenizers==0.21.4",
      "tomlkit==0.15.3",
      "torch==2.5.1+cu124",
      "torchvision==0.20.1+cu124",
      "tqdm==4.70.1",
      "transformers==4.50.0",
      "triton==3.1.0",
      "truststore==0.10.5",
      "typer==0.29.3",
      "typing-extensions==4.16.0",
      "typing-inspection==0.4.5",
      "urllib3==2.8.0"
    ]
  }
]
