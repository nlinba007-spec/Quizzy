from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import jwt
import os
from functools import wraps

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///antidoping.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)
CORS(app)

# Database Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    points = db.Column(db.Integer, default=0)
    level = db.Column(db.Integer, default=1)
    streak = db.Column(db.Integer, default=0)
    last_activity = db.Column(db.DateTime, default=datetime.utcnow)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    quiz_attempts = db.relationship('QuizAttempt', backref='user', lazy=True)
    user_badges = db.relationship('UserBadge', backref='user', lazy=True)

class Quiz(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    category = db.Column(db.String(100))
    difficulty = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    questions = db.relationship('Question', backref='quiz', lazy=True)

class Question(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    quiz_id = db.Column(db.Integer, db.ForeignKey('quiz.id'), nullable=False)
    question_text = db.Column(db.Text, nullable=False)
    options = db.Column(db.JSON, nullable=False)
    correct_answer = db.Column(db.Integer, nullable=False)
    explanation = db.Column(db.Text)
    points = db.Column(db.Integer, default=10)

class QuizAttempt(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    quiz_id = db.Column(db.Integer, db.ForeignKey('quiz.id'), nullable=False)
    score = db.Column(db.Integer, nullable=False)
    total_questions = db.Column(db.Integer, nullable=False)
    points_earned = db.Column(db.Integer, nullable=False)
    completed_at = db.Column(db.DateTime, default=datetime.utcnow)

class Badge(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    icon = db.Column(db.String(50))
    category = db.Column(db.String(50))
    requirement = db.Column(db.Integer)
    
    user_badges = db.relationship('UserBadge', backref='badge', lazy=True)

class UserBadge(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    badge_id = db.Column(db.Integer, db.ForeignKey('badge.id'), nullable=False)
    earned_at = db.Column(db.DateTime, default=datetime.utcnow)

# JWT Token decorator
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token is missing'}), 401
        
        try:
            if token.startswith('Bearer '):
                token = token[7:]
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = User.query.get(data['user_id'])
        except:
            return jsonify({'message': 'Token is invalid'}), 401
        
        return f(current_user, *args, **kwargs)
    return decorated

# Routes
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'message': 'Email already exists'}), 400
    
    user = User(
        name=data['name'],
        email=data['email'],
        password_hash=generate_password_hash(data['password'])
    )
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({'message': 'User created successfully'}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()
    
    if user and check_password_hash(user.password_hash, data['password']):
        token = jwt.encode({
            'user_id': user.id,
            'exp': datetime.utcnow() + timedelta(hours=24)
        }, app.config['SECRET_KEY'])
        
        return jsonify({
            'token': token,
            'user': {
                'id': user.id,
                'name': user.name,
                'email': user.email,
                'points': user.points,
                'level': user.level,
                'streak': user.streak
            }
        })
    
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_profile(current_user):
    badges = db.session.query(Badge).join(UserBadge).filter(UserBadge.user_id == current_user.id).all()
    
    return jsonify({
        'id': current_user.id,
        'name': current_user.name,
        'email': current_user.email,
        'points': current_user.points,
        'level': current_user.level,
        'streak': current_user.streak,
        'badges': [{'id': b.id, 'name': b.name, 'icon': b.icon} for b in badges]
    })

@app.route('/api/quizzes', methods=['GET'])
@token_required
def get_quizzes(current_user):
    quizzes = Quiz.query.all()
    return jsonify([{
        'id': q.id,
        'title': q.title,
        'description': q.description,
        'category': q.category,
        'difficulty': q.difficulty,
        'question_count': len(q.questions)
    } for q in quizzes])

@app.route('/api/quiz/<int:quiz_id>', methods=['GET'])
@token_required
def get_quiz(current_user, quiz_id):
    quiz = Quiz.query.get_or_404(quiz_id)
    questions = Question.query.filter_by(quiz_id=quiz_id).all()
    
    return jsonify({
        'id': quiz.id,
        'title': quiz.title,
        'description': quiz.description,
        'questions': [{
            'id': q.id,
            'question': q.question_text,
            'options': q.options,
            'correct_answer': q.correct_answer,
            'explanation': q.explanation,
            'points': q.points
        } for q in questions]
    })

@app.route('/api/quiz/<int:quiz_id>/submit', methods=['POST'])
@token_required
def submit_quiz(current_user, quiz_id):
    data = request.get_json()
    answers = data['answers']
    
    quiz = Quiz.query.get_or_404(quiz_id)
    questions = Question.query.filter_by(quiz_id=quiz_id).all()
    
    score = 0
    total_points = 0
    
    for i, question in enumerate(questions):
        if i < len(answers) and answers[i] == question.correct_answer:
            score += 1
            total_points += question.points
    
    # Update user points and level
    current_user.points += total_points
    current_user.level = (current_user.points // 500) + 1
    current_user.last_activity = datetime.utcnow()
    
    # Record quiz attempt
    attempt = QuizAttempt(
        user_id=current_user.id,
        quiz_id=quiz_id,
        score=score,
        total_questions=len(questions),
        points_earned=total_points
    )
    
    db.session.add(attempt)
    db.session.commit()
    
    # Check for new badges
    check_and_award_badges(current_user)
    
    return jsonify({
        'score': score,
        'total_questions': len(questions),
        'points_earned': total_points,
        'new_total_points': current_user.points,
        'new_level': current_user.level
    })

@app.route('/api/leaderboard', methods=['GET'])
@token_required
def get_leaderboard(current_user):
    users = User.query.order_by(User.points.desc()).limit(50).all()
    
    leaderboard = []
    for i, user in enumerate(users):
        leaderboard.append({
            'rank': i + 1,
            'id': user.id,
            'name': user.name,
            'points': user.points,
            'level': user.level,
            'streak': user.streak,
            'is_current_user': user.id == current_user.id
        })
    
    return jsonify(leaderboard)

@app.route('/api/badges', methods=['GET'])
@token_required
def get_badges(current_user):
    all_badges = Badge.query.all()
    user_badge_ids = [ub.badge_id for ub in current_user.user_badges]
    
    return jsonify([{
        'id': b.id,
        'name': b.name,
        'description': b.description,
        'icon': b.icon,
        'category': b.category,
        'requirement': b.requirement,
        'earned': b.id in user_badge_ids
    } for b in all_badges])

def check_and_award_badges(user):
    """Check if user qualifies for new badges"""
    # Quiz completion badges
    quiz_count = QuizAttempt.query.filter_by(user_id=user.id).count()
    
    # Points badges
    if user.points >= 1000:
        award_badge_if_not_exists(user.id, 'point-collector')
    
    # Quiz badges
    if quiz_count >= 1:
        award_badge_if_not_exists(user.id, 'first-quiz')
    if quiz_count >= 10:
        award_badge_if_not_exists(user.id, 'quiz-master')

def award_badge_if_not_exists(user_id, badge_name):
    badge = Badge.query.filter_by(name=badge_name).first()
    if badge:
        existing = UserBadge.query.filter_by(user_id=user_id, badge_id=badge.id).first()
        if not existing:
            user_badge = UserBadge(user_id=user_id, badge_id=badge.id)
            db.session.add(user_badge)
            db.session.commit()

def init_db():
    """Initialize database with sample data"""
    db.create_all()
    
    # Create sample badges
    if not Badge.query.first():
        badges = [
            Badge(name='first-quiz', description='Complete your first quiz', icon='🎯', category='quiz', requirement=1),
            Badge(name='quiz-master', description='Complete 10 quizzes', icon='📚', category='quiz', requirement=10),
            Badge(name='streak-warrior', description='Maintain a 7-day streak', icon='🔥', category='streak', requirement=7),
            Badge(name='point-collector', description='Earn 1000 points', icon='💰', category='points', requirement=1000),
            Badge(name='clean-champion', description='Complete all anti-doping modules', icon='🏆', category='special', requirement=1),
        ]
        
        for badge in badges:
            db.session.add(badge)
    
    # Create sample quiz
    if not Quiz.query.first():
        quiz = Quiz(
            title='Anti-Doping Basics',
            description='Test your knowledge of fundamental anti-doping principles',
            category='Basics',
            difficulty='easy'
        )
        db.session.add(quiz)
        db.session.commit()
        
        questions = [
            Question(
                quiz_id=quiz.id,
                question_text='What does WADA stand for?',
                options=['World Anti-Doping Agency', 'World Athletic Drug Association', 'World Association of Drug Athletes', 'World Anti-Drug Athletics'],
                correct_answer=0,
                explanation='WADA stands for World Anti-Doping Agency, the international organization that monitors and coordinates the fight against doping in sport.',
                points=10
            ),
            Question(
                quiz_id=quiz.id,
                question_text='Which of the following is considered a prohibited substance?',
                options=['Caffeine in small amounts', 'Anabolic steroids', 'Sports drinks', 'Protein supplements'],
                correct_answer=1,
                explanation='Anabolic steroids are prohibited substances that enhance performance artificially.',
                points=15
            )
        ]
        
        for question in questions:
            db.session.add(question)
    
    db.session.commit()

if __name__ == '__main__':
    with app.app_context():
        init_db()
    app.run(debug=True, port=5000)