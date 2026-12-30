import type { workshops } from './workshops'
type Copy = (typeof workshops)['fr']
export const frequencies = { daily: '*', weekdays: '1-5', monday: '1', friday: '5' }
export const channels = ['local','telegram']
export const zones = ['Europe/Zurich','Europe/Paris','Europe/Berlin','Europe/London','America/Toronto','UTC']
const quote = (s: string) => "'" + s.replaceAll("'", "'\"'\"'") + "'"
export const validName = /^[a-z0-9]+(-[a-z0-9]+)*$/
export function outputs(c: Copy, kind: 'skill'|'routine', vals: string[]) {
  const skill = kind==='skill'
  const labels = skill ? c.skillLabels : c.routineLabels
  const values = vals.map(s=>s.trim())
  const name = values[skill?0:5]
  if (!name || !validName.test(name) || name.length>64 || values.some((v,i)=>!v && !(skill && i===5))) return []
  const human = values.slice()
  if (!skill) {
    if (!Object.hasOwn(frequencies,values[2]) || !channels.includes(values[8]) || !zones.includes(values[3]) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(values[1])) return []
    human[2]=c.days[Object.keys(frequencies).indexOf(values[2])]
    human[8]=c.channels[channels.indexOf(values[8])]
  }
  const rows=labels.map((label,i)=>label+' — '+(human[i]||'—'))
  const method=rows.join('\n')
  const json=JSON.stringify(labels.map((label,i)=>({label,value:values[i]})),null,2)
  const result=[
    {title:c.prompt,file:name+'-'+kind+'.txt',body:(skill?c.request:c.plan)+'\n\n'+method},
    {title:c.data,file:name+'-'+kind+'.json',body:json},
  ]
  if (skill) {
    const header=['---','name: '+JSON.stringify(name),'description: '+JSON.stringify(values[1].replace(/\s+/g,' ')),'---','','# '+name]
    const body=labels.slice(1).map((label,i)=>'## '+label+'\n\n'+(values[i+1]||'—'))
    result.push({title:'SKILL.md',file:'SKILL.md',body:header.join('\n')+'\n\n'+body.join('\n\n')+'\n'},
      {title:c.verify,file:name+'-test.txt',body:['/'+name+' '+values[9],rows[6],rows[7],c.check].join('\n\n')})
  } else {
    const [h,m]=values[1].split(':').map(Number)
    const schedule=m+' '+h+' * * '+frequencies[values[2] as keyof typeof frequencies]
    const cmd=['hermes cron create',quote(schedule),quote(method),'--skill',quote(name),'--timezone',quote(values[3]),'--deliver',quote(values[8])].join(' ')
    const edit='hermes cron edit JOB_ID --schedule '+quote(schedule)+' --timezone '+quote(values[3])
    result.push({title:c.cron,file:name+'-cron.txt',body:cmd},
      {title:c.install,file:name+'-setup.txt',body:[c.how,'hermes skills list\nhermes cron status',c.gateway,cmd,'hermes cron list',c.controls,'hermes cron run JOB_ID',edit,'hermes cron pause JOB_ID','hermes cron cancel JOB_ID','hermes cron resume JOB_ID',c.check].join('\n\n')})
  }
  return result
}
