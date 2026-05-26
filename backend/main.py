from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import mysql.connector
from pydantic import BaseModel
from fastapi.responses import Response

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="@70149699se.",
        database="assessia"
    )

class Student(BaseModel):
    id: int
    name: str
    roll_no: str
    email: str
    dept: str
    gpa: float

class Course(BaseModel):
    id: int = None
    code: str
    name: str
    credits: int
    instructor: str

class Admin(BaseModel):
    id: int
    name: str
    email: str
    password: str

@app.get("/read")
def read_data():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, name, roll_no, email, dept, gpa FROM student")
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.post("/insert")
def insert_data(student: Student):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "INSERT INTO student (name, roll_no, email, dept, gpa) VALUES (%s, %s, %s, %s, %s)"
        values = (student.name, student.roll_no, student.email, student.dept, student.gpa)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Data saved successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.delete("/delete")
def delete_data(id: int):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "DELETE FROM student WHERE id = %s"
        values = (id,)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Data deleted successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.put("/update")
def update_data(id: int, student: Student):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = """
        UPDATE student
        SET name = %s,
            roll_no = %s,
            email = %s,
            dept = %s,
            gpa = %s
        WHERE id = %s
        """
        values = (student.name, student.roll_no, student.email, student.dept, student.gpa, id)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Data updated successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/courses")
def get_courses():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, code, name, credits, instructor FROM courses")
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.post("/courses")
def add_course(course: Course):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "INSERT INTO courses (code, name, credits, instructor) VALUES (%s, %s, %s, %s)"
        values = (course.code, course.name, course.credits, course.instructor)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Course added successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.delete("/courses/{course_id}")
def delete_course(course_id: int):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "DELETE FROM courses WHERE id = %s"
        cursor.execute(query, (course_id,))
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Course deleted successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/admin")
def get_admin():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, name, email, password FROM admin")
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.get("/students")
def get_all_students():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, name, roll_no, email, password, dept, gpa FROM student")
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.get("/attendance")
def get_attendance():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT a.id, s.name as student_name, c.name as course_name, a.date, a.status 
            FROM attendance a
            JOIN student s ON a.student_id = s.id
            JOIN courses c ON a.course_id = c.id
            ORDER BY a.date DESC
        """)
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.put("/attendance/{id}")
def update_attendance(id: int, data: dict):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "UPDATE attendance SET status = %s WHERE id = %s"
        values = (data["status"], id)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Attendance updated successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.delete("/attendance/{id}")
def delete_attendance(id: int):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM attendance WHERE id = %s", (id,))
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Attendance deleted successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/marks")
def get_marks():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT m.id, s.name as student_name, s.roll_no, c.name as course_name, 
                   m.marks_obtained, m.grade
            FROM marks m
            JOIN student s ON m.student_id = s.id
            JOIN courses c ON m.course_id = c.id
            ORDER BY s.name
        """)
        records = cursor.fetchall()
        cursor.close()
        conn.close()
        return records
    except Exception as e:
        return {"error": str(e)}

@app.put("/marks/{id}")
def update_mark(id: int, data: dict):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "UPDATE marks SET marks_obtained = %s, grade = %s WHERE id = %s"
        values = (data["marks_obtained"], data["grade"], id)
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Mark updated successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.delete("/marks/{id}")
def delete_mark(id: int):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("DELETE FROM marks WHERE id = %s", (id,))
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Mark deleted successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.get("/dashboard")
def get_dashboard():
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("SELECT COUNT(*) as total FROM student")
        totalStudents = cursor.fetchone()["total"]
        
        cursor.execute("SELECT COUNT(*) as total FROM courses")
        totalCourses = cursor.fetchone()["total"]
        
        cursor.execute("SELECT AVG(gpa) as avg_gpa FROM student")
        avgGpa = cursor.fetchone()["avg_gpa"] or 0
        
        cursor.execute("SELECT COUNT(*) as total, SUM(CASE WHEN status = 'Present' THEN 1 ELSE 0 END) as present FROM attendance")
        attendanceData = cursor.fetchone()
        attendanceRate = (attendanceData["present"] / attendanceData["total"] * 100) if attendanceData["total"] > 0 else 0
        
        cursor.execute("SELECT name, roll_no, gpa FROM student ORDER BY id DESC LIMIT 5")
        recentStudents = cursor.fetchall()
        
        cursor.execute("SELECT dept, AVG(gpa) as gpa FROM student GROUP BY dept")
        deptPerformance = cursor.fetchall()
        
        cursor.close()
        conn.close()
        
        return {
            "totalStudents": totalStudents,
            "totalCourses": totalCourses,
            "avgGpa": avgGpa,
            "attendanceRate": round(attendanceRate, 1),
            "recentStudents": recentStudents,
            "gpaTrend": [],
            "attendanceDistribution": {"present": 0, "absent": 0, "late": 0},
            "deptPerformance": deptPerformance
        }
    except Exception as e:
        return {"error": str(e)}

@app.get("/reports")
def get_reports():
    try:
        reports = [
            {"title": "Student Performance Summary", "type": "students", "date": "2024-03-15"},
            {"title": "Attendance Analysis Report", "type": "attendance", "date": "2024-03-14"},
            {"title": "Grade Distribution Report", "type": "marks", "date": "2024-03-13"},
            {"title": "Course Completion Report", "type": "courses", "date": "2024-03-12"},
        ]
        return reports
    except Exception as e:
        return {"error": str(e)}

@app.get("/download-report/{report_type}")
def download_report(report_type: str):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        
        if report_type == "students":
            cursor.execute("SELECT id, name, roll_no, email, dept, gpa FROM student")
            data = cursor.fetchall()
            filename = "students_report.csv"
            content = "ID,Name,Roll No,Email,Department,GPA\n"
            for row in data:
                content += f"{row['id']},{row['name']},{row['roll_no']},{row['email']},{row['dept']},{row['gpa']}\n"
        
        elif report_type == "attendance":
            cursor.execute("""
                SELECT s.name, s.roll_no, c.name as course, a.date, a.status 
                FROM attendance a
                JOIN student s ON a.student_id = s.id
                JOIN courses c ON a.course_id = c.id
            """)
            data = cursor.fetchall()
            filename = "attendance_report.csv"
            content = "Student Name,Roll No,Course,Date,Status\n"
            for row in data:
                content += f"{row['name']},{row['roll_no']},{row['course']},{row['date']},{row['status']}\n"
        
        elif report_type == "marks":
            cursor.execute("""
                SELECT s.name, s.roll_no, c.name as course, m.marks_obtained, m.grade 
                FROM marks m
                JOIN student s ON m.student_id = s.id
                JOIN courses c ON m.course_id = c.id
            """)
            data = cursor.fetchall()
            filename = "marks_report.csv"
            content = "Student Name,Roll No,Course,Marks,Grade\n"
            for row in data:
                content += f"{row['name']},{row['roll_no']},{row['course']},{row['marks_obtained']},{row['grade']}\n"
        
        elif report_type == "courses":
            cursor.execute("SELECT code, name, credits, instructor FROM courses")
            data = cursor.fetchall()
            filename = "courses_report.csv"
            content = "Course Code,Course Name,Credits,Instructor\n"
            for row in data:
                content += f"{row['code']},{row['name']},{row['credits']},{row['instructor']}\n"
        
        else:
            return {"error": "Invalid report type"}
        
        cursor.close()
        conn.close()
        
        return Response(
            content=content,
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
    except Exception as e:
        return {"error": str(e)}

@app.put("/update-admin")
def update_admin(data: dict):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "UPDATE admin SET name = %s, email = %s WHERE email = %s"
        values = (data["name"], data["newEmail"], data["email"])
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Admin updated successfully"}
    except Exception as e:
        return {"error": str(e)}

@app.put("/update-student")
def update_student(data: dict):
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "UPDATE student SET name = %s, email = %s WHERE email = %s"
        values = (data["name"], data["newEmail"], data["email"])
        cursor.execute(query, values)
        conn.commit()
        cursor.close()
        conn.close()
        return {"message": "Student updated successfully"}
    except Exception as e:
        return {"error": str(e)}