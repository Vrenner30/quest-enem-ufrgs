async function debug() {
  try {
    const res = await fetch('https://api.enem.dev/v1/exams/2023/questions');
    if (!res.ok) {
      console.log('Failed to fetch:', res.status, res.statusText);
      return;
    }
    const data = await res.json();
    console.log('Total questions:', data.questions.length);
    const disciplines = new Set(data.questions.map((q: any) => q.discipline));
    console.log('Available disciplines:', Array.from(disciplines));
  } catch (e) {
    console.error(e);
  }
}

debug();
