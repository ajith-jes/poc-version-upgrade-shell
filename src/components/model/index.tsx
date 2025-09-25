import React, { useState } from 'react'
import { Button } from '../stories/Button'
import { Model } from '../stories/Model'


const ModelPage = () => {
    const [show, setShow] = useState(false)

    return (
        <div>
            <Button onClick={() => setShow(true)}>click me</Button>
            <Model close={setShow} model={show} >
                <div style={{ background: "white", width: "500px", height: "400px" }}>
                    ajith
                </div>

            </Model>
        </div>
    )
}

export default ModelPage