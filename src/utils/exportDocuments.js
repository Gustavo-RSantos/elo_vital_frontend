function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
}

function openPrintDocument({ title, subtitle, issuedAt, bodyHtml }) {
    const printWindow = window.open("", "_blank", "width=900,height=720")
    if (!printWindow) {
        alert(
            "Não foi possível abrir a janela de exportação. Verifique se o bloqueador de pop-ups está ativo.",
        )
        return
    }

    const html = `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(title)} — Elo Vital</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

      @page {
        size: A4;
        margin: 14mm;
      }

      * {
        box-sizing: border-box;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      body {
        margin: 0;
        font-family: 'Nunito', system-ui, -apple-system, sans-serif;
        color: #11134C;
        background: #FFFFFF;
        font-size: 13px;
        line-height: 1.45;
      }

      .doc-header {
        background: #11134C;
        color: #FFFFFF;
        padding: 20px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 20px;
      }

      .brand {
        font-size: 16px;
        font-weight: 800;
        letter-spacing: -0.02em;
        margin-bottom: 4px;
      }

      .brand span {
        color: #FC866B;
      }

      .doc-title {
        margin: 0;
        font-size: 20px;
        font-weight: 800;
      }

      .doc-subtitle {
        margin: 3px 0 0;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.72);
      }

      .doc-meta {
        text-align: right;
        flex-shrink: 0;
      }

      .doc-meta small {
        display: block;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: rgba(255, 255, 255, 0.6);
      }

      .doc-meta strong {
        font-size: 12px;
        font-weight: 700;
      }

      .section {
        margin-bottom: 18px;
        break-inside: avoid;
      }

      .section-title {
        font-size: 12px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #462D77;
        border-bottom: 1.5px solid #E4DDF0;
        padding-bottom: 6px;
        margin: 0 0 10px;
      }

      .grid-3 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }

      .grid-4 {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }

      .info-box {
        background: #FBF9FD;
        border: 1px solid #E4DDF0;
        border-radius: 8px;
        padding: 10px 12px;
      }

      .info-box small {
        display: block;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #55507A;
        margin-bottom: 3px;
      }

      .info-box strong {
        font-size: 14px;
        font-weight: 800;
        color: #11134C;
      }

      .pill-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .pill {
        padding: 6px 12px;
        border-radius: 8px;
        background: #F1EDF8;
        color: #462D77;
        font-weight: 700;
        font-size: 12px;
      }

      .pill-alert {
        background: #FFF3E8;
        border: 1px solid #F4C4B7;
        color: #8B3A20;
      }

      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 12px;
      }

      th {
        text-align: left;
        background: #FBF9FD;
        color: #55507A;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        padding: 8px 10px;
        border-bottom: 1.5px solid #E4DDF0;
      }

      td {
        padding: 8px 10px;
        border-bottom: 1px solid #E4DDF0;
        vertical-align: middle;
      }

      tr {
        break-inside: avoid;
      }

      .mono {
        font-family: 'DM Mono', monospace;
      }

      .badge {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
      }

      .badge-done {
        background: #EDF8F3;
        color: #2E7D5B;
      }

      .badge-missed {
        background: #FDECEA;
        color: #B3261E;
      }

      .badge-pending {
        background: #FFF3E8;
        color: #8A4B0F;
      }

      .emergency-card {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        border-radius: 10px;
        background: #FFF3E8;
        border: 1px solid #F4C4B7;
      }

      .empty-text {
        color: #55507A;
        font-style: italic;
        margin: 0;
      }

      .doc-footer {
        margin-top: 24px;
        padding-top: 10px;
        border-top: 1px dashed #E4DDF0;
        display: flex;
        justify-content: space-between;
        font-size: 10px;
        color: #55507A;
      }
    </style>
  </head>
  <body>
    <header class="doc-header">
      <div>
        <div class="brand">Elo <span>Vital</span></div>
        <h1 class="doc-title">${escapeHtml(title)}</h1>
        ${subtitle ? `<p class="doc-subtitle">${escapeHtml(subtitle)}</p>` : ""}
      </div>
      <div class="doc-meta">
        <small>Data de emissão</small>
        <strong>${escapeHtml(issuedAt)}</strong>
      </div>
    </header>

    ${bodyHtml}

    <footer class="doc-footer">
      <span>Documento gerado pelo Elo Vital · Uso exclusivo para acompanhamento clínico e familiar</span>
      <span>Emitido em ${escapeHtml(issuedAt)}</span>
    </footer>

    <script>
      window.onload = function () {
        setTimeout(function () {
          window.focus();
          window.print();
        }, 250);
      };
      window.onafterprint = function () {
        window.close();
      };
    </script>
  </body>
</html>`

    printWindow.document.open()
    printWindow.document.write(html)
    printWindow.document.close()
}

/**
 * Exporta apenas os dados clínicos relevantes da Ficha Médica do paciente.
 */
export function exportMedicalFileDocument({ patient, medications = [] }) {
    const issuedAt = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    })

    const conditions = patient?.conditions ?? []
    const allergies = patient?.allergies ?? []
    const emergency = patient?.emergencyContact ?? {}

    const conditionsHtml =
        conditions.length > 0
            ? `<div class="pill-list">${conditions
                .map((c) => `<span class="pill">${escapeHtml(c)}</span>`)
                .join("")}</div>`
            : `<p class="empty-text">Nenhuma condição de saúde registrada.</p>`

    const allergiesHtml =
        allergies.length > 0
            ? `<div class="pill-list">${allergies
                .map((a) => `<span class="pill pill-alert">⚠ ${escapeHtml(a)}</span>`)
                .join("")}</div>`
            : `<p class="empty-text">Nenhuma alergia registrada.</p>`

    const medicationsHtml =
        medications.length > 0
            ? `<table>
          <thead>
            <tr>
              <th>Medicamento</th>
              <th>Dosagem</th>
              <th>Frequência</th>
              <th>Horários</th>
            </tr>
          </thead>
          <tbody>
            ${medications
                .map(
                    (m) => `
              <tr>
                <td><strong>${escapeHtml(m.name)}</strong></td>
                <td>${escapeHtml(m.dosage)}</td>
                <td>${escapeHtml(m.frequency)}</td>
                <td class="mono">${escapeHtml((m.times ?? []).join(" · ") || "—")}</td>
              </tr>`,
                )
                .join("")}
          </tbody>
        </table>`
            : `<p class="empty-text">Nenhum medicamento em uso cadastrado.</p>`

    const bodyHtml = `
    <section class="section">
      <h2 class="section-title">Dados do Paciente</h2>
      <div class="grid-3">
        <div class="info-box">
          <small>Nome completo</small>
          <strong>${escapeHtml(patient?.name || "—")}</strong>
        </div>
        <div class="info-box">
          <small>Idade</small>
          <strong>${escapeHtml(`${patient?.age ?? 0} anos`)}</strong>
        </div>
        <div class="info-box">
          <small>Tipo sanguíneo</small>
          <strong>${escapeHtml(patient?.bloodType || "—")}</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Condições de Saúde</h2>
      ${conditionsHtml}
    </section>

    <section class="section">
      <h2 class="section-title">Alergias</h2>
      ${allergiesHtml}
    </section>

    <section class="section">
      <h2 class="section-title">Medicamentos em Uso</h2>
      ${medicationsHtml}
    </section>

    <section class="section">
      <h2 class="section-title">Contato de Emergência</h2>
      <div class="emergency-card">
        <div>
          <strong>${escapeHtml(emergency.name || "Não informado")}</strong>
          <div style="font-size: 12px; color: #55507A;">${escapeHtml(emergency.relation || "Contato")}</div>
        </div>
        <strong class="mono" style="font-size: 15px; color: #C93851;">
          ${escapeHtml(emergency.phone || "—")}
        </strong>
      </div>
    </section>
  `

    openPrintDocument({
        title: "Ficha Médica do Paciente",
        subtitle: `${patient?.name || "Paciente"} · Tipo sanguíneo ${patient?.bloodType || "—"}`,
        issuedAt,
        bodyHtml,
    })
}

/**
 * Exporta apenas os dados do dia selecionado no Relatório Diário do paciente.
 */
export function exportDailyReportDocument({
                                              patient,
                                              report,
                                              activities = [],
                                              isToday = false,
                                          }) {
    const issuedAt = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    })

    const formattedDate = report?.date
        ? new Date(report.date).toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "Data não informada"

    const total = report?.total ?? 0
    const done = report?.done ?? 0
    const missed = report?.missed ?? 0
    const pending = report?.pending ?? 0
    const adherence = total > 0 ? Math.round((done / total) * 100) : 0

    const typeLabels = {
        medication: "Remédio",
        water: "Água",
        measurement: "Medição",
        exercise: "Exercício",
    }

    const activitiesHtml =
        activities.length > 0
            ? `<table>
          <thead>
            <tr>
              <th>Horário</th>
              <th>Atividade</th>
              <th>Categoria</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            ${activities
                .map((item) => {
                    const isActuallyDone = isToday
                        ? item.status === "done"
                        : missed === 0
                            ? true
                            : item.status === "done"
                    const isMissed = !isActuallyDone && !isToday

                    const badgeClass = isActuallyDone
                        ? "badge-done"
                        : isMissed
                            ? "badge-missed"
                            : "badge-pending"
                    const badgeText = isActuallyDone
                        ? "Realizado"
                        : isMissed
                            ? "Não feito"
                            : "Pendente"

                    return `
                  <tr>
                    <td class="mono"><strong>${escapeHtml(item.time)}</strong></td>
                    <td>${escapeHtml(item.label)}</td>
                    <td>${escapeHtml(typeLabels[item.type] || item.type)}</td>
                    <td><span class="badge ${badgeClass}">${badgeText}</span></td>
                  </tr>`
                })
                .join("")}
          </tbody>
        </table>`
            : `<p class="empty-text">Nenhuma atividade detalhada registrada para esta data.</p>`

    const bodyHtml = `
    <section class="section">
      <h2 class="section-title">Identificação e Resumo do Dia</h2>
      <div class="grid-4">
        <div class="info-box">
          <small>Paciente</small>
          <strong>${escapeHtml(patient?.name || "—")}</strong>
        </div>
        <div class="info-box">
          <small>Adesão do dia</small>
          <strong class="mono">${adherence}% (${done}/${total})</strong>
        </div>
        <div class="info-box">
          <small>Pendências</small>
          <strong class="mono">${pending}</strong>
        </div>
        <div class="info-box">
          <small>Não realizados</small>
          <strong class="mono">${missed}</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Detalhamento das Atividades — ${escapeHtml(formattedDate)}</h2>
      ${activitiesHtml}
    </section>
  `

    openPrintDocument({
        title: "Relatório Diário de Cuidados",
        subtitle: `${patient?.name || "Paciente"} · ${formattedDate}`,
        issuedAt,
        bodyHtml,
    })
}

/**
 * Exporta apenas os dados relevantes do Histórico de Saúde do paciente
 * no período selecionado (pressão arterial, glicemia e registros).
 */
export function exportHealthHistoryDocument({
                                                patient,
                                                measurements = [],
                                                periodLabel = "Últimos 30 dias",
                                                viewLabel = "Ambos",
                                            }) {
    const issuedAt = new Date().toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    })

    const totalRecords = measurements.length
    const avgSystolic =
        totalRecords > 0
            ? Math.round(
                measurements.reduce((acc, item) => acc + (Number(item.systolic) || 0), 0) /
                totalRecords,
            )
            : 0
    const avgDiastolic =
        totalRecords > 0
            ? Math.round(
                measurements.reduce((acc, item) => acc + (Number(item.diastolic) || 0), 0) /
                totalRecords,
            )
            : 0
    const avgGlucose =
        totalRecords > 0
            ? Math.round(
                measurements.reduce((acc, item) => acc + (Number(item.glucose) || 0), 0) /
                totalRecords,
            )
            : 0
    const outOfRangeDays = measurements.filter(
        (item) => Number(item.systolic) > 139 || Number(item.glucose) > 139,
    ).length

    const orderedRows = [...measurements].reverse()

    const tableHtml =
        orderedRows.length > 0
            ? `<table>
          <thead>
            <tr>
              <th>Data</th>
              <th>Sistólica</th>
              <th>Diastólica</th>
              <th>Pressão</th>
              <th>Glicemia</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            ${orderedRows
                .map((m) => {
                    const systolic = Number(m.systolic) || 0
                    const diastolic = Number(m.diastolic) || 0
                    const glucose = Number(m.glucose) || 0
                    const bpOk = systolic < 140 && diastolic < 90
                    const glucOk = glucose < 140
                    const isNormal = bpOk && glucOk

                    const formattedDate = m.date
                        ? new Date(m.date).toLocaleDateString("pt-BR")
                        : "—"

                    return `
                  <tr>
                    <td><strong>${escapeHtml(formattedDate)}</strong></td>
                    <td class="mono">${escapeHtml(systolic)}</td>
                    <td class="mono">${escapeHtml(diastolic)}</td>
                    <td class="mono">${escapeHtml(`${systolic}/${diastolic}`)}</td>
                    <td class="mono">${escapeHtml(`${glucose} mg/dL`)}</td>
                    <td>
                      <span class="badge ${isNormal ? "badge-done" : "badge-pending"}">
                        ${isNormal ? "Normal" : "Atenção"}
                      </span>
                    </td>
                  </tr>`
                })
                .join("")}
          </tbody>
        </table>`
            : `<p class="empty-text">Nenhuma medição registrada no período selecionado.</p>`

    const bodyHtml = `
    <section class="section">
      <h2 class="section-title">Resumo do Período (${escapeHtml(periodLabel)} · Visualização: ${escapeHtml(viewLabel)})</h2>
      <div class="grid-4">
        <div class="info-box">
          <small>Pressão média</small>
          <strong class="mono">${escapeHtml(`${avgSystolic}/${avgDiastolic} mmHg`)}</strong>
        </div>
        <div class="info-box">
          <small>Glicemia média</small>
          <strong class="mono">${escapeHtml(`${avgGlucose} mg/dL`)}</strong>
        </div>
        <div class="info-box">
          <small>Medições no período</small>
          <strong class="mono">${escapeHtml(totalRecords)}</strong>
        </div>
        <div class="info-box">
          <small>Registros de atenção</small>
          <strong class="mono">${escapeHtml(outOfRangeDays)}</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Histórico Detalhado de Medições</h2>
      ${tableHtml}
    </section>
  `

    openPrintDocument({
        title: "Histórico de Saúde do Paciente",
        subtitle: `${patient?.name || "Paciente"} · ${periodLabel}`,
        issuedAt,
        bodyHtml,
    })
}