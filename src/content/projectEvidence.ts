// Claims here describe what the linked repositories document, not independent
// proof of a live production deployment. Flagship snapshots reviewed 1 December 2026;
// other entries retain their previously recorded scope and need separate refresh.
export const projectEvidence: Record<string, {
  scope: { en: string; vi: string };
  proof: { en: string; vi: string };
  boundary: { en: string; vi: string };
}> = {
  flashsale: {
    scope: {"en": "Java Spring Boot payment service with PostgreSQL idempotency, transactional outbox, RabbitMQ consumers and Redis caching.", "vi": "Dịch vụ thanh toán Java Spring Boot với idempotency PostgreSQL, transactional outbox, consumer RabbitMQ và cache Redis."},
    proof: {"en": "Immutable source snapshot 4327f4c records 175 passing tests at aa5ac1c on 19 Nov 2026 and subsequent local drills. These are repository records, not tests rerun by this portfolio repair.", "vi": "Snapshot mã nguồn 4327f4c ghi nhận 175 test đạt tại aa5ac1c ngày 19/11/2026 và các lần thực hành local sau đó. Đây là bản ghi repository, không phải test được chạy lại khi sửa portfolio."},
    boundary: {"en": "Local payment providers are simulated. No live bank rail, continuously running AKS platform or production throughput is established; local k6 runs are not production benchmarks.", "vi": "Nhà cung cấp thanh toán local là mô phỏng. Chưa xác lập kết nối ngân hàng thật, nền tảng AKS chạy liên tục hoặc throughput production; kết quả k6 local không phải benchmark production."},
  },
  quanlykho: {
    scope: {"en": "Flutter and FastAPI/PostgreSQL workflows cover inventory, scoped approvals, double-entry bookkeeping and append-only audit controls.", "vi": "Luồng Flutter và FastAPI/PostgreSQL gồm tồn kho, duyệt theo phạm vi, sổ cái kép và kiểm soát audit chỉ thêm."},
    proof: {"en": "README snapshot 363dcfde records CI at 2e753d1 on 17 Nov 2026: 1,285 backend passed, 8 skipped, 1 xfailed and 355 frontend passed. No fresh project-suite run is claimed here.", "vi": "README snapshot 363dcfde ghi CI tại 2e753d1 ngày 17/11/2026: backend đạt 1.285, bỏ qua 8, xfailed 1; frontend đạt 355. Không khẳng định đã chạy lại suite dự án ở đây."},
    boundary: {"en": "Financial and treasury operations are simulations, not verified banking integrations, real-money processing or certified compliance. Preview endpoints do not establish production SLAs.", "vi": "Nghiệp vụ tài chính và ngân quỹ là mô phỏng, không phải tích hợp ngân hàng đã xác minh, giao dịch tiền thật hoặc chứng nhận tuân thủ. Endpoint preview không xác lập SLA production."},
  },
  'doc-intelligence': {
    scope: { en: 'The repository documents document search, retrieval and citation-aware answer flows across its services.', vi: 'Repository ghi lại các luồng tìm kiếm tài liệu, truy xuất và trả lời kèm nguồn dẫn giữa các dịch vụ.' },
    proof: { en: 'README, portfolio audit and a recorded nightly run show the documented scope and its test state.', vi: 'README, bản kiểm tra portfolio và lần chạy nightly cho thấy phạm vi được ghi lại cùng trạng thái kiểm thử.' },
    boundary: { en: 'The latest checked nightly load test failed; frontend and backend were not verified as one release.', vi: 'Bài kiểm thử tải nightly được kiểm tra gần nhất đã thất bại; frontend và backend chưa được xác nhận cùng một bản phát hành.' },
  },
  'aks-sre': {
    scope: {"en": "Terraform Azure blueprint, Argo CD configuration, static policy gates and observability manifests with recorded local kind exercises.", "vi": "Bản thiết kế Azure Terraform, cấu hình Argo CD, cổng chính sách tĩnh và manifest quan sát với các bản ghi thực hành kind local."},
    proof: {"en": "README snapshot d1363b70 links kind rollback evidence from 19 Nov 2026 and records a separate three-node recovery drill on 28 Nov 2026. The records are not fresh tests of this portfolio release.", "vi": "README snapshot d1363b70 dẫn bằng chứng rollback kind ngày 19/11/2026 và ghi thực hành khôi phục ba node riêng ngày 28/11/2026. Các bản ghi không phải kiểm thử mới của lần phát hành portfolio này."},
    boundary: {"en": "The 28 Nov 2026 cloud evidence is Terraform validation and mock plans. Azure runtime, cloud failover and GitOps promotion require separate validation; public mirrors do not establish an active private AKS topology or production SLOs.", "vi": "Bằng chứng cloud ngày 28/11/2026 là kiểm tra Terraform và mock plan. Runtime Azure, failover cloud và GitOps promotion cần xác minh riêng; bản mirror công khai không xác lập topology AKS riêng đang hoạt động hoặc SLO production."},
  },
  minierp: {
    scope: { en: 'A manufacturing ERP simulation documents lot allocation, FEFO, BOM and traceability workflows.', vi: 'Bản mô phỏng ERP sản xuất ghi lại phân bổ theo lô, FEFO, BOM và truy xuất nguồn gốc.' },
    proof: { en: 'Implementation and historical test records are in the README; the linked CI run shows a later failure.', vi: 'README có ghi nhận triển khai và kiểm thử trước đây; lần chạy CI được dẫn cho thấy một lỗi về sau.' },
    boundary: { en: 'No live factory deployment is verified. Historical test counts are not a fresh test result.', vi: 'Chưa có bằng chứng triển khai tại nhà máy thật. Số lượng test trong tài liệu không phải kết quả kiểm thử mới.' },
  },
  incidentiq: {
    scope: {"en": "Tenant-aware Python Worker API with D1 metadata/FTS, Workers AI, optional Vectorize retrieval, document ETL and a TypeScript tool endpoint.", "vi": "API Python Worker nhận diện tenant với metadata/FTS D1, Workers AI, Vectorize tùy chọn, ETL tài liệu và endpoint công cụ TypeScript."},
    proof: {"en": "Source snapshot d7e3e57 documents implemented paths. Historical 19 Nov 2026 local 30-case keyword and hybrid records report 20/20 document ID Recall@5 and 10/10 abstentions on one synthetic corpus, using real Workers AI and an in-memory cosine index.", "vi": "Snapshot d7e3e57 ghi các luồng đã triển khai. Bản ghi keyword và hybrid local 30 case ngày 19/11/2026 báo 20/20 Recall@5 mã tài liệu và 10/10 từ chối trên một corpus tổng hợp, dùng Workers AI thật và chỉ mục cosine trong bộ nhớ."},
    boundary: {"en": "That local run excluded hosted Vectorize and ETL and showed no retrieval gain over keyword. Live retrieval quality, tenant isolation, ETL recovery, frontend authentication and production deployment need separate validation.", "vi": "Lần chạy local đó không gồm Vectorize được host và ETL, không cho thấy lợi thế truy xuất so với từ khóa. Chất lượng thực tế, cách ly tenant, khôi phục ETL, xác thực frontend và triển khai production cần xác minh riêng."},
  },
  supportdesk: {
    scope: { en: 'Ticket workflows, grounded AI drafts, output guardrails and evaluation code are documented.', vi: 'Repository ghi lại luồng ticket, bản nháp AI dựa trên tài liệu, rào chắn đầu ra và mã đánh giá.' },
    proof: { en: 'README and CV evidence describe the implemented paths and their operating limits.', vi: 'README và tài liệu kiểm chứng mô tả các luồng đã có và giới hạn vận hành của chúng.' },
    boundary: { en: 'The default runner is in-process; a live Temporal cluster has not been verified.', vi: 'Bộ chạy mặc định nằm trong tiến trình; chưa kiểm chứng trên cluster Temporal thực.' },
  },
  creditflow: {
    scope: { en: 'A demo risk decision-support workflow documents model evaluation, experiment tracking and human-review states.', vi: 'Bản demo hỗ trợ quyết định rủi ro ghi lại đánh giá mô hình, theo dõi thử nghiệm và trạng thái duyệt của con người.' },
    proof: { en: 'The README describes the workflow and its authentication caveat.', vi: 'README mô tả luồng xử lý và giới hạn về xác thực.' },
    boundary: { en: 'Uses a shared demo API key; it is not a production lending or banking approval system.', vi: 'Sử dụng API key chung cho demo; đây không phải hệ thống phê duyệt cho vay hoặc ngân hàng production.' },
  },
  apexinspect: {
    scope: { en: 'The repository documents dataset preparation, detection training, model export and benchmark interfaces.', vi: 'Repository ghi lại chuẩn bị dữ liệu, huấn luyện phát hiện, xuất mô hình và giao diện benchmark.' },
    proof: { en: 'The README describes the pipeline and target metrics; target values are not treated as measured results.', vi: 'README mô tả pipeline và chỉ tiêu mục tiêu; các chỉ tiêu này không được xem là kết quả đã đo.' },
    boundary: { en: 'No independently verified model accuracy or production edge latency is available.', vi: 'Chưa có số liệu độc lập xác nhận độ chính xác mô hình hoặc độ trễ tại thiết bị biên production.' },
  },
};
