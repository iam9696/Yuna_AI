# Technology: Apache Airflow

Constraints for work using Apache Airflow:
- Perform database queries and network requests inside tasks, not while importing a DAG module.
- Pass small serializable values through XCom rather than complete data frames.
- Keep effective task_id values distinct within a DAG after TaskGroup prefixes are applied.
- Use an operator's template_fields for arguments that need Jinja rendering at task execution.
