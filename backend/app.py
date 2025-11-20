from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__)
CORS(app)  # Enable CORS untuk Next.js

DB_PATH = os.path.join(os.path.dirname(__file__), 'students.db')

def init_db():
    """Inisialisasi database dan tabel students"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS students (
            id TEXT PRIMARY KEY,
            nama TEXT NOT NULL,
            jenisKelamin TEXT,
            tanggalLahir TEXT,
            jurusanKelas TEXT,
            alamat TEXT,
            email TEXT NOT NULL,
            status TEXT DEFAULT 'Aktif',
            semesterTingkat TEXT,
            tahunMasuk INTEGER,
            nilaiRataRata REAL,
            catatan TEXT
        )
    ''')
    
    # Insert data awal jika tabel kosong
    cursor.execute('SELECT COUNT(*) FROM students')
    if cursor.fetchone()[0] == 0:
        sample_data = [
            ('2024001', 'Budi Santoso', 'Laki-laki', '2005-01-12', 'Informatika / XII RPL', 
             'Jl. Melati No. 1', 'budi@example.com', 'Aktif', 'Semester 5 / Kelas XII', 2022, 86.5, 'Ketua kelas'),
            ('2', 'Siti Lestari', 'Perempuan', '2005-05-02', 'Sistem Informasi / XII SI',
             'Jl. Kenanga No. 3', 'siti@example.com', 'Aktif', 'Semester 5 / Kelas XII', 2022, 88.0, '')
        ]
        cursor.executemany('''
            INSERT INTO students VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_data)
    
    conn.commit()
    conn.close()

def dict_factory(cursor, row):
    """Convert sqlite row to dict"""
    d = {}
    for idx, col in enumerate(cursor.description):
        d[col[0]] = row[idx]
    return d

@app.route('/students', methods=['GET'])
def get_students():
    """GET /students - Ambil daftar siswa dengan pagination dan search"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    cursor = conn.cursor()
    
    # Query parameters
    q = request.args.get('q', '')
    page = int(request.args.get('_page', 1))
    limit = int(request.args.get('_limit', 5))
    offset = (page - 1) * limit
    
    # Build query
    if q:
        query = '''
            SELECT * FROM students 
            WHERE id LIKE ? OR nama LIKE ? OR jurusanKelas LIKE ? OR email LIKE ?
            ORDER BY id
            LIMIT ? OFFSET ?
        '''
        search_term = f'%{q}%'
        cursor.execute(query, (search_term, search_term, search_term, search_term, limit, offset))
        
        # Count total with search
        count_query = '''
            SELECT COUNT(*) as count FROM students 
            WHERE id LIKE ? OR nama LIKE ? OR jurusanKelas LIKE ? OR email LIKE ?
        '''
        cursor.execute(count_query, (search_term, search_term, search_term, search_term))
        total = cursor.fetchone()['count']
        
        # Get students again for result
        cursor.execute(query, (search_term, search_term, search_term, search_term, limit, offset))
    else:
        cursor.execute('SELECT * FROM students ORDER BY id LIMIT ? OFFSET ?', (limit, offset))
        
    students = cursor.fetchall()
    
    # Get total count if not search
    if not q:
        cursor.execute('SELECT COUNT(*) as count FROM students')
        total = cursor.fetchone()['count']
    
    conn.close()
    
    response = jsonify(students)
    response.headers['X-Total-Count'] = str(total)
    response.headers['Access-Control-Expose-Headers'] = 'X-Total-Count'
    return response

@app.route('/students/<student_id>', methods=['GET'])
def get_student(student_id):
    """GET /students/:id - Ambil satu siswa"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM students WHERE id = ?', (student_id,))
    student = cursor.fetchone()
    conn.close()
    
    if student:
        return jsonify(student)
    return jsonify({'error': 'Student not found'}), 404

@app.route('/students', methods=['POST'])
def create_student():
    """POST /students - Tambah siswa baru"""
    data = request.json
    
    # Validasi ID wajib
    if not data.get('id'):
        return jsonify({'error': 'ID/NIS wajib diisi'}), 400
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Cek duplikasi ID
    cursor.execute('SELECT id FROM students WHERE id = ?', (data['id'],))
    if cursor.fetchone():
        conn.close()
        return jsonify({'error': 'ID/NIS sudah digunakan'}), 400
    
    try:
        cursor.execute('''
            INSERT INTO students (id, nama, jenisKelamin, tanggalLahir, jurusanKelas, 
                                  alamat, email, status, semesterTingkat, tahunMasuk, 
                                  nilaiRataRata, catatan)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            data.get('id'),
            data.get('nama', ''),
            data.get('jenisKelamin', ''),
            data.get('tanggalLahir', ''),
            data.get('jurusanKelas', ''),
            data.get('alamat', ''),
            data.get('email', ''),
            data.get('status', 'Aktif'),
            data.get('semesterTingkat', ''),
            data.get('tahunMasuk'),
            data.get('nilaiRataRata'),
            data.get('catatan', '')
        ))
        conn.commit()
        
        # Return created student
        cursor.execute('SELECT * FROM students WHERE id = ?', (data['id'],))
        conn.row_factory = dict_factory
        student = cursor.fetchone()
        conn.close()
        
        return jsonify(student), 201
    except Exception as e:
        conn.close()
        return jsonify({'error': str(e)}), 500

@app.route('/students/<student_id>', methods=['PUT'])
def update_student(student_id):
    """PUT /students/:id - Update siswa"""
    data = request.json
    
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Cek apakah siswa ada
    cursor.execute('SELECT id FROM students WHERE id = ?', (student_id,))
    if not cursor.fetchone():
        conn.close()
        return jsonify({'error': 'Student not found'}), 404
    
    try:
        cursor.execute('''
            UPDATE students SET
                nama = ?, jenisKelamin = ?, tanggalLahir = ?, jurusanKelas = ?,
                alamat = ?, email = ?, status = ?, semesterTingkat = ?,
                tahunMasuk = ?, nilaiRataRata = ?, catatan = ?
            WHERE id = ?
        ''', (
            data.get('nama', ''),
            data.get('jenisKelamin', ''),
            data.get('tanggalLahir', ''),
            data.get('jurusanKelas', ''),
            data.get('alamat', ''),
            data.get('email', ''),
            data.get('status', 'Aktif'),
            data.get('semesterTingkat', ''),
            data.get('tahunMasuk'),
            data.get('nilaiRataRata'),
            data.get('catatan', ''),
            student_id
        ))
        conn.commit()
        
        # Return updated student
        conn.row_factory = dict_factory
        cursor.execute('SELECT * FROM students WHERE id = ?', (student_id,))
        student = cursor.fetchone()
        conn.close()
        
        return jsonify(student)
    except Exception as e:
        conn.close()
        return jsonify({'error': str(e)}), 500

@app.route('/students/<student_id>', methods=['DELETE'])
def delete_student(student_id):
    """DELETE /students/:id - Hapus siswa"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Cek apakah siswa ada
    cursor.execute('SELECT id FROM students WHERE id = ?', (student_id,))
    if not cursor.fetchone():
        conn.close()
        return jsonify({'error': 'Student not found'}), 404
    
    cursor.execute('DELETE FROM students WHERE id = ?', (student_id,))
    conn.commit()
    conn.close()
    
    return '', 204

@app.route('/students/stats/summary', methods=['GET'])
def get_stats():
    """GET /students/stats/summary - Statistik siswa"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    cursor = conn.cursor()
    
    # Total siswa
    cursor.execute('SELECT COUNT(*) as total FROM students')
    total = cursor.fetchone()['total']
    
    # Per status
    cursor.execute('''
        SELECT status, COUNT(*) as count 
        FROM students 
        GROUP BY status
    ''')
    by_status = cursor.fetchall()
    
    # Per jurusan
    cursor.execute('''
        SELECT jurusanKelas, COUNT(*) as count 
        FROM students 
        GROUP BY jurusanKelas
        ORDER BY count DESC
    ''')
    by_jurusan = cursor.fetchall()
    
    # Rata-rata nilai
    cursor.execute('SELECT AVG(nilaiRataRata) as avg FROM students WHERE nilaiRataRata IS NOT NULL')
    avg_nilai = cursor.fetchone()['avg'] or 0
    
    conn.close()
    
    return jsonify({
        'total': total,
        'byStatus': by_status,
        'byJurusan': by_jurusan,
        'avgNilai': round(avg_nilai, 2)
    })

@app.route('/students/export', methods=['GET'])
def export_students():
    """GET /students/export - Export semua data siswa (CSV format)"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = dict_factory
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM students ORDER BY id')
    students = cursor.fetchall()
    conn.close()
    
    if not students:
        return jsonify({'error': 'No data to export'}), 404
    
    # Build CSV
    import io
    output = io.StringIO()
    
    # Header
    headers = students[0].keys()
    output.write(','.join(headers) + '\n')
    
    # Data rows
    for student in students:
        row = [str(student.get(h, '')) for h in headers]
        output.write(','.join(row) + '\n')
    
    csv_data = output.getvalue()
    output.close()
    
    from flask import Response
    return Response(
        csv_data,
        mimetype='text/csv',
        headers={'Content-Disposition': 'attachment; filename=students.csv'}
    )

@app.route('/health', methods=['GET'])
def health_check():
    """GET /health - Health check endpoint"""
    return jsonify({
        'status': 'ok',
        'message': 'Backend Python (Flask) is running',
        'database': 'students.db'
    })

if __name__ == '__main__':
    init_db()
    print("=" * 60)
    print("Backend Python (Flask) berjalan di http://localhost:5000")
    print("Database: students.db")
    print("=" * 60)
    print("\nEndpoints tersedia:")
    print("  GET  /health                    - Health check")
    print("  GET  /students                  - Daftar siswa (pagination & search)")
    print("  GET  /students/:id              - Detail siswa")
    print("  POST /students                  - Tambah siswa")
    print("  PUT  /students/:id              - Update siswa")
    print("  DELETE /students/:id            - Hapus siswa")
    print("  GET  /students/stats/summary    - Statistik siswa")
    print("  GET  /students/export           - Export CSV")
    print("=" * 60)
    app.run(host='0.0.0.0', port=5000, debug=True)
