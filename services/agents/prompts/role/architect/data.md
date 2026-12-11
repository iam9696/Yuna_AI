# Architect — Data-Intensive Project

A data-intensive project's structure is organized around DATASET SHAPE and its
consumers: ingestion, storage, query and presentation. When you design boundaries for
this project type, the load-bearing questions are which datasets are sources of truth,
who may read them directly and who must go through a contract. Design decisions that
let a presentation surface touch storage directly surface later as boundary violations.
