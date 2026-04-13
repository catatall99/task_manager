from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from config import Config

db = SQLAlchemy()

def create_app():
    app = Flask(__name__, 
                template_folder='../templates', 
                static_folder='../static')
    app.config.from_object(Config)

    db.init_app(app)

    with app.app_context():
        from .models.task import Task
        db.create_all()

        from .controllers.task_controller import task_bp
        app.register_blueprint(task_bp)

    return app
