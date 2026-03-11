export function formatDate(date: Date, pattern: string = 'MM/dd/yyyy'): string {
  if (!(date instanceof Date) || isNaN(date.getTime())) return '';

  const yyyy = date.getFullYear();
  const yy = String(yyyy).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const mmm = date.toLocaleString('default', { month: 'short' });
  const mmmm = date.toLocaleString('default', { month: 'long' });
  const dd = String(date.getDate()).padStart(2, '0');
  const d = String(date.getDate());
  const EEE = date.toLocaleString('default', { weekday: 'short' });
  const EEEE = date.toLocaleString('default', { weekday: 'long' });
  const HH = String(date.getHours()).padStart(2, '0');
  const hh = String(date.getHours() % 12 || 12).padStart(2, '0');
  const mmn = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const a = date.getHours() >= 12 ? 'PM' : 'AM';

  switch (pattern) {
    case 'MM/dd/yyyy':
      return `${mm}/${dd}/${yyyy}`;
    case 'dd/MM/yyyy':
      return `${dd}/${mm}/${yyyy}`;
    case 'yyyy-MM-dd':
      return `${yyyy}-${mm}-${dd}`;
    case 'dd MMM yyyy':
      return `${dd} ${mmm} ${yyyy}`;
    case 'dd MMMM yyyy':
      return `${dd} ${mmmm} ${yyyy}`;
    case 'EEE, dd MMM yyyy':
      return `${EEE}, ${dd} ${mmm} ${yyyy}`;
    case 'EEEE, dd MMMM yyyy':
      return `${EEEE}, ${dd} ${mmmm} ${yyyy}`;
    case 'yyyy/MM/dd HH:mm':
      return `${yyyy}/${mm}/${dd} ${HH}:${mmn}`;
    case 'yyyy/MM/dd hh:mm a':
      return `${yyyy}/${mm}/${dd} ${hh}:${mmn} ${a}`;
    case 'full-datetime':
      return `${EEEE}, ${dd} ${mmmm} ${yyyy} ${hh}:${mmn}:${ss} ${a}`;
    case 'dd/MM':
      return `${EEE}, ${mmm}`;
    default:
      // fallback simple tokens replacement
      return pattern
        .replace('yyyy', yyyy.toString())
        .replace('yy', yy)
        .replace('MMMM', mmmm)
        .replace('MMM', mmm)
        .replace('MM', mm)
        .replace('dd', dd)
        .replace('d', d)
        .replace('EEE', EEE)
        .replace('EEEE', EEEE)
        .replace('HH', HH)
        .replace('hh', hh)
        .replace('mm', mmn)
        .replace('ss', ss)
        .replace('a', a);
  }
}
