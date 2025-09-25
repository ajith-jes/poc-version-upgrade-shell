import React from 'react'
import { Button } from '../stories/Button'
import { Model } from '../stories/Model'
import { TestStore } from '../../../stores/test'


const ModelPage = () => {
const testStore = TestStore.useContainer();
    return (
        <div>
            <Button onClick={() => testStore.setShow(true)}>click mee</Button>
            <Model close={testStore.setShow} model={testStore.show} >
                <div style={{ background: "white", width: "500px", height: "400px" }}>
                    ajithey
                </div>

            </Model>
        </div>
    )
}

export default ModelPage