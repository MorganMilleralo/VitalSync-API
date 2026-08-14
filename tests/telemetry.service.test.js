const { evaluarReglas } = require('../src/services/telemetry.service');

//VALIDAR LÓGICA DEL MOTOR DE REGLAS
describe('Motor de Reglas de Telemetría', () => {
  test('Debe detectar Taquicardia (>100 bpm)', () => {
    const res = evaluarReglas({ ritmo_cardiaco: 110, nivel_oxigeno: 95 });
    expect(res.estado).toBe('Crítico X');
    expect(res.alertas[0].tipo).toBe('Taquicardia');
  });

  test('Debe detectar Hipoxemia (<90%)', () => {
    const res = evaluarReglas({ ritmo_cardiaco: 80, nivel_oxigeno: 85 });
    expect(res.estado).toBe('Crítico X');
    expect(res.alertas[0].tipo).toBe('Hipoxemia');
  });

  test('Debe detectar paciente Estable', () => {
    const res = evaluarReglas({ ritmo_cardiaco: 80, nivel_oxigeno: 98 });
    expect(res.estado).toBe('Estable ✓');
    expect(res.alertas.length).toBe(0);
  });
});