# Technology: Apache Airflow

Constraints for work using Apache Airflow:
- Keep database queries and network requests out of DAG module top-level execution.
- Use XCom for small serializable task messages, not entire data frames.
- Give each task a unique effective task_id within its DAG, including TaskGroup prefixes.
- Place Jinja expressions only in operator arguments listed in that operator's template_fields when runtime rendering is required.
