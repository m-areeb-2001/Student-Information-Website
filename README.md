# Student Information Management Website

A modern, cloud-based portal for displaying student profiles, course information, and academic achievements. Built with React and Bootstrap 5.

## 🎯 Project Overview

This Student Information Management Website provides a professional platform to showcase student information, academic programs, and achievements to external stakeholders. The website is publicly accessible without requiring login, making it easy for anyone to browse and view student information.

## ✨ Features

- **Home Dashboard**: Statistics overview, hero section, and quick search
- **Students Directory**: Browseable list with search and filter functionality
- **Student Profiles**: Detailed individual pages with personal info, courses, and achievements
- **Course Catalog**: View all available courses with details
- **Course Details**: Comprehensive course information with enrolled students
- **Achievements Gallery**: Student achievements organized by categories
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Modern UI/UX**: Professional design with smooth navigation

## 🛠️ Technologies Used

### Frontend
- **React 18**: Modern UI library
- **React Router DOM**: Client-side routing
- **Bootstrap 5**: Responsive CSS framework
- **React Bootstrap**: Bootstrap components for React

### Tools & Deployment
- **Vite**: Fast build tool and dev server
- **Vercel**: Cloud hosting platform
- **Git & GitHub**: Version control
- **JSON**: Data storage format

## 📁 Project Structure

```
Student Information Website/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Students.jsx
│   │   ├── StudentProfile.jsx
│   │   ├── Courses.jsx
│   │   ├── CourseDetails.jsx
│   │   ├── Achievements.jsx
│   │   └── About.jsx
│   ├── data/
│   │   ├── students.json
│   │   ├── courses.json
│   │   └── achievements.json
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd "Student Information Website"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🌐 Deployment to Vercel

This project is configured for easy deployment to Vercel:

1. **Push your code to GitHub**

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite configuration

3. **Deploy**:
   - Click "Deploy"
   - Your site will be live in minutes!

The `vercel.json` file is already configured with the necessary settings for Vite and React Router.

## 📄 Pages

### Home Page (`/`)
- Hero section with welcome message
- Search bar for quick student lookup
- Statistics cards (total students, courses, achievements)
- Quick navigation links

### Students Directory (`/students`)
- Grid of student cards with photos
- Search functionality (name, ID, department, email)
- Department filter
- View profile buttons

### Student Profile (`/students/:id`)
- Student photo and basic information
- Contact details
- Enrolled courses with links
- Achievements organized by category
- GPA display

### Course Catalog (`/courses`)
- Course cards with code, title, instructor
- Department filter
- Enrolled student count
- Course details links

### Course Details (`/courses/:code`)
- Full course description
- Instructor and department information
- Course statistics
- List of enrolled students with profile links

### Achievements Gallery (`/achievements`)
- Achievements organized by category
- Category filter
- Achievement icons and descriptions
- Number of students who achieved each award

### About Page (`/about`)
- Project overview
- Features list
- Technologies used
- Project team information

## 📊 Data Structure

### Students JSON
```json
{
  "id": "S001",
  "name": "Student Name",
  "department": "Information Science",
  "email": "email@ssuet.edu.pk",
  "phone": "+92-300-1234567",
  "gpa": 3.8,
  "photo": "url",
  "enrolledCourses": ["CS101", "CS201"],
  "achievements": ["ACH001", "ACH002"]
}
```

### Courses JSON
```json
{
  "code": "CS101",
  "title": "Course Title",
  "instructor": "Instructor Name",
  "department": "Computer Science",
  "credits": 3,
  "description": "Course description",
  "enrolledStudents": ["S001", "S002"],
  "semester": "Fall 2024"
}
```

### Achievements JSON
```json
{
  "id": "ACH001",
  "title": "Achievement Title",
  "category": "Academic Excellence",
  "description": "Description",
  "icon": "🎓",
  "students": ["S001", "S002"]
}
```

## 🎨 Customization

### Adding New Students
Edit `src/data/students.json` and add new student objects following the existing structure.

### Adding New Courses
Edit `src/data/courses.json` and add new course objects.

### Adding New Achievements
Edit `src/data/achievements.json` and add new achievement objects.

### Styling
Customize styles in `src/index.css` or modify Bootstrap classes in components.

## 📝 Notes

- All data is stored in JSON files for simplicity
- Student photos use UI Avatars API for placeholder images
- The website is fully responsive and works on all devices
- No authentication required - completely public access
- All routes are configured for client-side routing

## 👥 Project Team

**Information Science Department**  
Sir Syed University of Engineering and Technology

**Group Members:**
- Sameer Hassan (005)
- Esha Asim (018)
- Umama Amjad (042)
- Mohammad Muddassir Mansoori (038)

## 📄 License

This project is created for educational purposes as part of a university course.

---

**Built with ❤️ using React and Bootstrap**
