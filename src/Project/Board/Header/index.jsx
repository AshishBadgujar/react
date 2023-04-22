import React from 'react';

import { Button, Select } from 'shared/components';
import { useProject } from 'shared/hooks/useProject';
import { useHistory } from 'react-router-dom'
import { Header, BoardName, Div } from './Styles';

const ProjectBoardHeader = () => {
  const { setProjectId, projects, data } = useProject()

  const projectOptions = projects.map(item => {
    return { value: item.id, label: item.name }
  })

  const history = useHistory()
  function handleChange(value) {
    setProjectId(value)
    history.push(`/project/${value}`)
  }
  return (

    <Header>
      <BoardName>Kanban board</BoardName>
      {/* <Div>
        <Select name="project" value={data.id} label="Select Project" options={projectOptions} onChange={(value) => handleChange(value)} />
      </Div>
      <Button icon="plus" onClick={() => history.push('/create-project')}>
        Project
      </Button> */}
    </Header>
  )
}
const projectOptions = [
  {
    value: "122605",
    label: "Curent"

  },
  {
    value: "sbdf",
    label: "Ashish"
  },
  {
    value: "id",
    label: "Bhargav"
  },

]
export default ProjectBoardHeader;
