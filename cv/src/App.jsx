import { useState } from 'react'

function Input({ mode, ...props }) {
  return (<div>
    <label htmlFor={props.id}>{props.name}</label>
    <br />
    <input onChange={(e) => props.onChange(e, props.id)} value={props.value} type={props.type} id={props.id} />
  </div>)
}

function Section({ mode, ...props }) {
  const [sectionData, setSectionData] = useState(props)


  function handleChange(e, id) {

    const newData = { ...sectionData }

    newData.inputs.forEach((item, index) => {
      if (item.id === id) {
        newData.inputs[index].value = e.target.value;
      }
    })

    setSectionData(newData)
  }

  function handleDataAdd() {
    const newData = { ...sectionData }

    if (!newData.editing) {
      newData.data.push({
        id: crypto.randomUUID(),
        inputs: JSON.parse(JSON.stringify(newData.inputs))
      })
    } else {
      const id = newData.editing;
      let indexToEdit;
      newData.data.forEach((data, index) => {
        if (data.id === id) {
          indexToEdit = index;
        }
      })

      newData.data[indexToEdit].inputs = JSON.parse(JSON.stringify(newData.inputs));
      newData.editing = null;
    }

    newData.inputs.forEach((_, index) => {
      newData.inputs[index].value = "";
    })
    setSectionData(newData)
  }

  function handleDataDelete(id) {
    const newData = { ...sectionData };
    let indexToDelete;
    newData.data.forEach((data, index) => {
      if (data.id === id) {
        indexToDelete = index
      }
    })

    if (newData.editing === id) {
      newData.editing = null;

      newData.inputs.forEach((_, index) => {
        newData.inputs[index].value = "";
      })
    }

    newData.data.splice(indexToDelete, 1)

    setSectionData(newData)
  }

  function handleDataEdit(id) {
    const newData = { ...sectionData };

    newData.editing = id;

    let indexToEdit;
    newData.data.forEach((data, index) => {
      if (data.id === id) {
        indexToEdit = index
      }
    })

    newData.inputs = newData.data[indexToEdit].inputs;


    setSectionData(newData)
  }

  return (<div className='section'>
    {mode === 'view' && sectionData.data && sectionData.data.length === 0 ? null : <h2>{props.name}</h2>}
    <form>
      {sectionData.inputs.map(input => {
        if (mode === 'edit') {
          return <Input onChange={handleChange} key={input.id} {...input} />
        }

      })}
      {mode === 'view' && sectionData.data && sectionData.data.map((data, index) => {
        return (
          <div key={data.id} className='sectionItem'>
            <h3>#{index + 1}</h3>
            <div className="dataContainer">
              {data.inputs.map(input => {
                return (
                  <div key={input.id} className='data'>
                    <h4>{input.name}</h4>
                    <p>{input.value.length === 0 ? "undefined" : input.value}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
      {sectionData.data && mode === 'edit' &&
        <button type='button' onClick={handleDataAdd}>Add data</button>}
    </form>
    {mode === 'view' && <div className="dataContainer">
      {sectionData.inputs.map(input => {
        if (!sectionData.data) {

          return (
            <div key={input.id}>
              <h3>{input.name}</h3>
              <p>{input.value.length === 0 ? "undefined" : input.value}</p>
            </div>
          )
        }
      })}
    </div>}
    {sectionData.data && mode === 'edit' &&
      <div>
        <h3>Added data ({sectionData.data.length})</h3>
        <div className="data">
          {sectionData.data.map(data => {

            return (
              <div className='dataValue' key={data.id}>
                <p>{data.inputs[0].value || "undefined"}</p>

                <button onClick={() => handleDataEdit(data.id)}>Edit</button>
                <button onClick={() => handleDataDelete(data.id)}>Delete</button>
              </div>)
          })}
        </div>
      </div>
    }
  </div>)
}

const sections = [
  {
    name: 'Contact Info',
    id: crypto.randomUUID(),
    inputs: [
      {
        name: 'Name',
        type: 'text',
        id: crypto.randomUUID(),
        value: "",
      },
      {
        name: 'Email address',
        type: 'email',
        id: crypto.randomUUID(),
        value: "",
      },
      {
        name: 'Phone number',
        type: 'tel',
        id: crypto.randomUUID(),
        value: "",
      }
    ]
  },
  {
    name: 'Education',
    id: crypto.randomUUID(),
    inputs: [
      {
        name: 'School name',
        type: 'text',
        id: crypto.randomUUID(),
        value: '',
      },
      {
        name: 'Title of study',
        type: 'text',
        id: crypto.randomUUID(),
        value: '',
      },
      {
        name: 'Date of start',
        type: 'date',
        id: crypto.randomUUID(),
        value: ""
      },
      {
        name: 'Date of finish',
        type: 'date',
        id: crypto.randomUUID(),
        value: ""
      }
    ],
    data: []
  },
  {
    name: 'Experience',
    id: crypto.randomUUID(),
    inputs: [
      {
        name: 'Company name',
        type: 'text',
        id: crypto.randomUUID(),
        value: ""
      },
      {
        name: 'Position title',
        type: 'text',
        id: crypto.randomUUID(),
        value: ""
      },
      {
        name: 'Main responsabilities',
        type: 'text',
        id: crypto.randomUUID(),
        value: ""
      },
      {
        name: 'Joined on',
        type: 'date',
        id: crypto.randomUUID(),
        value: ""
      },
      {
        name: 'Worked until',
        type: 'date',
        id: crypto.randomUUID(),
        value: ""
      },
    ],
    data: []
  }
]

function App() {
  const [mode, setMode] = useState('edit');

  function toggleMode() {
    setMode(mode === 'edit' ? 'view' : 'edit')
  }

  return (
    <>
    <h1>CV app</h1>
      {sections.map(section => {
        return (
          <Section mode={mode} key={section.id} {...section} />
        )
      })}
      <button onClick={toggleMode}>Toggle mode</button>
    </>
  )
}

export default App
