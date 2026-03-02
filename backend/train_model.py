# train_model.py
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score
import joblib

CSV_PATH = "Crop_recommendation.csv"
MODEL_OUT = "model.pkl"
LABEL_OUT = "label_encoder.pkl"
RANDOM_STATE = 42

def main():
    df = pd.read_csv(CSV_PATH)
    feature_cols = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
    X = df[feature_cols]
    y = df["label"]
    le = LabelEncoder()
    y_enc = le.fit_transform(y)
    X_train, X_test, y_train, y_test = train_test_split(X, y_enc, test_size=0.2, random_state=RANDOM_STATE, stratify=y_enc)
    clf = RandomForestClassifier(n_estimators=200, random_state=RANDOM_STATE, n_jobs=-1)
    clf.fit(X_train, y_train)
    y_pred = clf.predict(X_test)
    print("Accuracy:", accuracy_score(y_test, y_pred))
    print(classification_report(y_test, y_pred, target_names=le.classes_))
    joblib.dump(clf, MODEL_OUT)
    joblib.dump(le, LABEL_OUT)
    print("Saved", MODEL_OUT, LABEL_OUT)

if __name__ == "__main__":
    main()
