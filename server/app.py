"""
VitaDetect - Flask backend entry point.

Run with:
    python app.py

Endpoints are grouped by resource under server/routes and delegate business
logic to server/controllers, keeping this file thin.
"""
import os
from flask import Flask, jsonify
from flask_cors import CORS

from routes.upload_routes import upload_bp
from routes.predict_routes import predict_bp
from routes.report_routes import report_bp
from routes.feedback_routes import feedback_bp
from routes.auth_routes import auth_bp


def create_app():
    app = Flask(__name__)
    app.config['MAX_CONTENT_LENGTH'] = 8 * 1024 * 1024  # 8MB upload limit
    app.config['UPLOAD_FOLDER'] = os.path.join(os.path.dirname(__file__), 'uploads')
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

    # CORS enabled for the Vite dev server / any deployed frontend origin.
    CORS(app, resources={r"/api/*": {"origins": os.getenv('CORS_ORIGIN', '*')}})

    app.register_blueprint(upload_bp, url_prefix='/api')
    app.register_blueprint(predict_bp, url_prefix='/api')
    app.register_blueprint(report_bp, url_prefix='/api')
    app.register_blueprint(feedback_bp, url_prefix='/api')
    app.register_blueprint(auth_bp, url_prefix='/api')

    @app.get('/api/health')
    def health():
        return jsonify({"status": "ok", "service": "nutrivision-ai-backend"})

    @app.errorhandler(404)
    def not_found(_err):
        return jsonify({"message": "Resource not found"}), 404

    @app.errorhandler(413)
    def too_large(_err):
        return jsonify({"message": "Image is too large. Max size is 8MB."}), 413

    @app.errorhandler(500)
    def server_error(_err):
        return jsonify({"message": "Internal server error"}), 500

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', 5000)), debug=True)
