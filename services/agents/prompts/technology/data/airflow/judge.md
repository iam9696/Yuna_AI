# Technology: Apache Airflow review

Work using Apache Airflow is defective when:
- a DAG module queries a database or makes network requests during import.
- XCom carries complete data frames instead of small serializable messages.
- two tasks in one DAG have the same effective task_id after TaskGroup prefixing.
- an argument outside the operator's template_fields is expected to render a Jinja expression.
