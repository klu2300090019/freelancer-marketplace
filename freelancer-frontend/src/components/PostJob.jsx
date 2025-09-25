import React, {useState} from 'react';

export default function PostJob(){
  const [title,setTitle]=useState('');
  const [desc,setDesc]=useState('');
  const [budget,setBudget]=useState('');
  const [msg,setMsg]=useState('');

  const submit = async (e) => {
    e?.preventDefault();
    const body = {title, description: desc, budget: parseFloat(budget)};
    try {
      const res = await fetch('http://localhost:8080/api/jobs', {
        method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)
      });
      if(res.ok){ setMsg('Job posted'); setTitle(''); setDesc(''); setBudget(''); }
      else setMsg('Failed to post job');
    } catch(err){
      setMsg('Error: '+err.message);
    }
  };

  return (
    <div>
      <h2>Post a Job</h2>
      <form onSubmit={submit}>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
        <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /><br/>
        <input placeholder="Budget" value={budget} onChange={e=>setBudget(e.target.value)} /><br/>
        <button type="submit">Post</button>
      </form>
      <div>{msg}</div>
    </div>
  );
}
