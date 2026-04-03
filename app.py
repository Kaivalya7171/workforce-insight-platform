import pickle
import numpy as np
from flask import Flask, render_template, request

app = Flask(__name__)

# ── Load pre-trained Logistic Regression model ────────────────────
try:
    with open("model.pkl", "rb") as f:
        model = pickle.load(f)
    print("Model loaded successfully.")
except FileNotFoundError:
    model = None
    print("WARNING: model.pkl not found. Place it in the project root folder.")
except Exception as e:
    model = None
    print("WARNING: Could not load model -", str(e))


# ── Route: Home ───────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html", prediction=None, error=None, form_data=None)


# ── Route: Predict ────────────────────────────────────────────────
@app.route("/predict", methods=["POST"])
def predict():
    form_data = request.form

    # Model availability check
    if model is None:
        return render_template(
            "index.html",
            prediction=None,
            error="Model file (model.pkl) not found. Please place it in the project root and restart the server.",
            form_data=form_data,
        )

    try:
        # ── Read and validate inputs ──────────────────────────────
        raw_age    = form_data.get("age", "").strip()
        raw_income = form_data.get("monthly_income", "").strip()
        raw_js     = form_data.get("job_satisfaction", "").strip()
        raw_wlb    = form_data.get("work_life_balance", "").strip()
        raw_ot     = form_data.get("overtime", "").strip()

        # All fields required
        if not all([raw_age, raw_income, raw_js, raw_wlb, raw_ot]):
            raise ValueError("All fields are required. Please fill in the complete form.")

        age               = float(raw_age)
        monthly_income    = float(raw_income)
        job_satisfaction  = float(raw_js)
        work_life_balance = float(raw_wlb)

        # Convert OverTime: "Yes" -> 1, "No" -> 0
        if raw_ot == "Yes":
            overtime = 1.0
        elif raw_ot == "No":
            overtime = 0.0
        else:
            raise ValueError("OverTime must be Yes or No.")

        # Range validation
        if not (18 <= age <= 100):
            raise ValueError("Age must be between 18 and 100.")
        if monthly_income < 0:
            raise ValueError("Monthly Income must be a positive number.")
        if job_satisfaction not in (1.0, 2.0, 3.0, 4.0):
            raise ValueError("Job Satisfaction must be 1, 2, 3, or 4.")
        if work_life_balance not in (1.0, 2.0, 3.0, 4.0):
            raise ValueError("Work-Life Balance must be 1, 2, 3, or 4.")

        # ── Predict ───────────────────────────────────────────────
        features   = np.array([[age, monthly_income, job_satisfaction, work_life_balance, overtime]])
        prediction = model.predict(features)[0]

        if int(prediction) == 1:
            result     = "High Burnout Risk"
            risk_level = "high"
        else:
            result     = "Low Burnout Risk"
            risk_level = "low"

        return render_template(
            "index.html",
            prediction=result,
            risk_level=risk_level,
            error=None,
            form_data=form_data,
        )

    except ValueError as ve:
        return render_template(
            "index.html",
            prediction=None,
            risk_level=None,
            error=str(ve),
            form_data=form_data,
        )
    except Exception as e:
        return render_template(
            "index.html",
            prediction=None,
            risk_level=None,
            error="Unexpected error: " + str(e),
            form_data=form_data,
        )


# ── Run ───────────────────────────────────────────────────────────
if __name__ == "__main__":
    print("Server starting at http://127.0.0.1:5000")
    app.run(debug=True, host="127.0.0.1", port=5000)
