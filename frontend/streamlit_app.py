import streamlit as st
import requests
import pandas as pd
import plotly.express as px
import time
from datetime import datetime

st.set_page_config(page_title="AI Finance Agent", layout="wide", initial_sidebar_state="expanded")

# Custom CSS for Premium Look
st.markdown("""
    <style>
    .main {
        background-color: #0f172a;
        color: #f1f5f9;
    }
    .stButton>button {
        background: linear-gradient(135deg, #38bdf8 0%, #2563eb 100%);
        color: white;
        border: none;
        border-radius: 0.75rem;
        padding: 0.75rem 1.5rem;
        font-weight: 600;
        transition: all 0.3s ease;
    }
    .stButton>button:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4);
    }
    .card {
        background: #1e293b;
        padding: 1.5rem;
        border-radius: 1rem;
        border: 1px solid #334155;
        margin-bottom: 1rem;
    }
    </style>
    """, unsafe_allow_html=True)

API_URL = "http://localhost:8080"

# Sidebar
st.sidebar.title("⚙️ Controls")
if st.sidebar.button("🔄 Sync Mailbox"):
    try:
        requests.post(f"{API_URL}/sync")
        st.sidebar.success("Sync Started!")
    except:
        st.sidebar.error("Could not connect to backend")

# Status Monitoring
status_placeholder = st.sidebar.empty()

def get_status():
    try:
        r = requests.get(f"{API_URL}/status")
        return r.json()
    except:
        return {"status": "error", "message": "Backend Offline"}

status = get_status()
status_placeholder.info(f"Status: {status['status'].upper()}\n\n{status['message']}")

if status['status'] == 'waiting_for_password':
    with st.sidebar.expander("🔐 Password Required", expanded=True):
        hint = st.text_input("Enter Password/Hint")
        if st.button("Submit Hint"):
            # Get the filename from the message
            filename = status['message'].split("for ")[1]
            requests.post(f"{API_URL}/provide-hint", json={"filename": filename, "hint": hint})
            st.success("Hint Submitted!")

# Main Dashboard
col1, col2, col3 = st.columns(3)

def fetch_data():
    try:
        r = requests.get(f"{API_URL}/data")
        return r.json()
    except:
        return {"trades": [], "portfolio": [], "mutual_funds": []}

data = fetch_data()

with col1:
    st.metric("Total Transactions", len(data['trades']))
with col2:
    st.metric("Active Holdings", len(data['portfolio']))
with col3:
    st.metric("MF Schemes", len(data['mutual_funds']))

# Charts
st.subheader("📊 Portfolio Distribution")
if data['portfolio']:
    df_p = pd.DataFrame(data['portfolio'])
    df_p['value'] = df_p['quantity'] * df_p['avg_price']
    fig = px.pie(df_p, values='value', names='instrument', hole=0.4, 
                 color_discrete_sequence=px.colors.qualitative.Pastel)
    fig.update_layout(template="plotly_dark", margin=dict(t=0, b=0, l=0, r=0))
    st.plotly_chart(fig, use_container_width=True)
else:
    st.info("No portfolio data yet. Sync your mailbox to populate.")

# Tabs for Data
tab1, tab2, tab3 = st.tabs(["📑 Transactions", "📈 Stock Holdings", "🏦 Mutual Funds"])

with tab1:
    if data['trades']:
        df_t = pd.DataFrame(data['trades'])
        # Clean DF
        if '_sa_instance_state' in df_t.columns: df_t = df_t.drop(columns=['_sa_instance_state'])
        st.dataframe(df_t, use_container_width=True)
    else:
        st.write("No transactions found.")

with tab2:
    if data['portfolio']:
        df_h = pd.DataFrame(data['portfolio'])
        if '_sa_instance_state' in df_h.columns: df_h = df_h.drop(columns=['_sa_instance_state'])
        st.dataframe(df_h, use_container_width=True)
    else:
        st.write("No stock holdings found.")

with tab3:
    if data['mutual_funds']:
        df_mf = pd.DataFrame(data['mutual_funds'])
        if '_sa_instance_state' in df_mf.columns: df_mf = df_mf.drop(columns=['_sa_instance_state'])
        st.dataframe(df_mf, use_container_width=True)
    else:
        st.write("No mutual funds found.")

# Auto-refresh
time.sleep(5)
st.rerun()
