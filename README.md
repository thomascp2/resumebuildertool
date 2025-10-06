# AI Resume Builder

A modern, AI-powered resume builder that helps you upload, edit, and polish your resume using Claude AI.

## Features

- 📤 **Upload Resume**: Drag-and-drop or click to upload your existing resume (.txt format)
- ✏️ **Edit Resume**: User-friendly text editor to make manual changes
- 🤖 **AI-Powered Improvements**: Uses Claude AI to analyze and enhance your resume
- 💡 **Smart Suggestions**: Get professional recommendations for better impact
- 📥 **Export**: Download your improved resume as a text file
- 🌓 **Dark Mode**: Automatically adapts to your system theme

## Tech Stack

- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Anthropic Claude API** - AI-powered resume improvement
- **React** - UI components

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation

1. Clone this repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Set up your environment variables:
```bash
# Copy the example env file
cp .env.local.example .env.local
```

4. Edit `.env.local` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Upload Your Resume**
   - Drag and drop a .txt file containing your resume
   - Or click "Choose File" to browse
   - Or click "Start from Scratch" to create a new resume

2. **Edit Your Resume**
   - Make manual edits in the text area
   - Your changes are automatically saved in the editor

3. **AI Improve**
   - Click the "AI Improve" button
   - Wait for Claude AI to analyze your resume
   - Review the suggestions in the right panel

4. **Apply Changes**
   - Click "Apply Changes" to replace your resume with the improved version
   - Or continue editing manually

5. **Download**
   - Click "Download" to save your resume as a .txt file

## API Routes

### POST `/api/improve-resume`

Improves a resume using Claude AI.

**Request Body:**
```json
{
  "resume": "Your resume content here..."
}
```

**Response:**
```json
{
  "improved": "Improved resume content..."
}
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Project Structure

```
resumebuildertool/
├── app/
│   ├── api/
│   │   └── improve-resume/
│   │       └── route.ts          # API endpoint for AI improvements
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── components/
│   ├── ResumeEditor.tsx           # Resume editing interface
│   └── ResumeUploader.tsx         # File upload component
├── .env.local.example             # Environment variables template
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies
├── tailwind.config.ts             # Tailwind configuration
└── tsconfig.json                  # TypeScript configuration
```

## Environment Variables

- `ANTHROPIC_API_KEY` - Your Anthropic API key (required)

## Tips for a Great Resume

- Use action verbs to describe your accomplishments
- Quantify your achievements with numbers and metrics
- Keep it concise - ideally 1-2 pages
- Tailor your resume to the job you're applying for
- Proofread carefully for spelling and grammar errors

## Contributing

Feel free to submit issues and enhancement requests!

## License

ISC
