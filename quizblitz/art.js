const glyphs=[
 '<path fill="#ff544c" d="M37 3C37 21 17 20 21 36q-6-4-7-12C-4 44 14 62 32 61 55 60 64 37 48 18q0 11-7 12Q47 15 37 3Z"/><path fill="#ffb041" d="M34 28Q33 40 22 43q-7 13 10 17 19-4 9-22l-3 7Z"/><path fill="#fff2ab" d="M32 46q-11 13 0 14 9-2 0-14"/>',
 '<path fill="#54b5ff" d="M31 4h22L36 26h21L13 62l11-25H7z"/><path fill="#b9ebff" d="M31 4h22L23 24 7 37Z"/><path fill="#3580ff" d="m24 37 33-11-44 36z"/>',
 '<path fill="#49df9f" d="M10 42C3 14 42 17 55 4 62 42 39 61 17 51Z"/><path fill="#baffae" d="M10 42C3 14 42 17 55 4Q46 27 10 42Z"/><path fill="#10ac7e" d="M7 57Q16 38 47 21 27 35 12 61Z"/>',
 '<path fill="#ffd348" d="m32 3 9 18 21 3-15 15 3 21-18-10-19 10 4-21L2 24l21-3z"/><path fill="#fff5a7" d="M32 3v30L2 24l21-3z"/><path fill="#ff9926" d="M32 33 62 24 47 39l3 21-18-10z"/><path fill="#ffe280" d="m13 60 19-27v17Z"/>',
 '<path fill="#b58aff" d="m4 15 15 14L32 9l13 20 15-14-6 34H10z"/><path fill="#e1c4ff" d="M4 15 19 29 32 9v35H9Z"/><path fill="#935aff" d="m32 25 6 8-6 8-6-8Z"/><path stroke="#b48bff" stroke-width="6" stroke-linecap="round" d="M13 55h38"/><g fill="#e7d0ff"><circle cx="5" cy="14" r="4"/><circle cx="32" cy="8" r="4"/><circle cx="59" cy="14" r="4"/></g>'
];
const topics=[
 '<circle cx="32" cy="32" r="28" fill="#359fff"/><path fill="#64eda0" d="M7 22Q14 5 31 4l-3 8-9 4 2 5-6 2 6 6 8 1 8 9-7 8-1 10-6-7-1-11-8-4ZM55 16l-12-5-7 10 7 3-4 9 7 8 5-3 1 9q13-19 3-31Z"/><path d="M10 17Q4 44 30 49q20 2 29-20a27 27 0 1 1-49-12" fill="#182771" opacity=".3"/>',
 '<g transform="rotate(-8 32 32)"><path fill="#fff2b0" d="M4 20 32 4l28 16v5H4z"/><path fill="#f3ac43" d="M16 19 32 10l16 9zM8 28h48v22H8z"/><path stroke="#fff1bc" stroke-width="8" d="M12 27v22m14-22v22m13-22v22m13-22v22"/><path fill="#ffcb70" d="M7 48h50v6H7zM3 55h58v5H3z"/></g>',
 '<g transform="rotate(11 32 32)"><path d="M23 7v21L7 51q-4 8 5 8h40q9 0 5-8L41 28V7" fill="#74d7fa" stroke="#dcfaff" stroke-width="4"/><path fill="#04b790" d="M20 35q12-6 24 0l11 17q2 5-4 5H13q-6 0-3-5Z"/><path stroke="#fff" stroke-width="7" stroke-linecap="round" d="M20 7h24"/><g fill="#9affda"><circle cx="25" cy="48" r="4"/><circle cx="36" cy="39" r="3"/><circle cx="31" cy="24" r="4"/></g></g>',
 '<g transform="rotate(-10 32 32)"><path fill="#3686ff" d="M6 22h52v29H28L16 60v-9H6Z"/><rect x="3" y="6" width="48" height="37" rx="9" fill="#fff2bd"/><path stroke="#eb6246" stroke-width="5" fill="none" d="M16 34 26 15h2l9 19M20 28h14"/></g>',
 '<g transform="rotate(-9 32 32)"><path fill="#ff8956" d="M6 22h52v32q0 5-5 5H11q-5 0-5-5Z"/><path fill="#ffe3ad" d="M5 22h54v8H5zM5 12l54-7v9L5 21Z"/><path stroke="#283366" stroke-width="6" d="m14 11 7 8m10-10 7 8m10-10 7 8M15 22l-6 8m24-8-6 8m24-8-6 8"/><path fill="#fff6cd" d="M26 35v19l17-10Z"/></g>',
 '<path fill="#b399ff" d="m32 2 9 20 21 10-21 10-9 20-9-20L2 32l21-10Z"/><path fill="#f8ecff" d="M32 2v30H2l21-10Z"/>'
];
const artwork=(data)=>'<svg aria-hidden="true" class="art" viewBox="0 0 64 64">'+data+'</svg>';
