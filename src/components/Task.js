import {useEffect, useState} from "react";

export function Task() {
    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([]);
    const [progress, setProgress] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const sendData = () => {
        if (!title.trim()) {
            setErrorMessage("Title cannot be empty");
            return;
        }

        setProgress(true);
        fetch("http://localhost:8080/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({title})
        }).then(r => {
            if (r.ok) {
                getData();
            } else {
                setErrorMessage(`${r.status} ${r.statusText}`);
            }
            setProgress(false);
        }).catch(error => {
            setProgress(false);
            setErrorMessage(error);
        })
    }

    const getData = () => {
        setProgress(true);
        fetch("http://localhost:8080/api/tasks")
            .then(response => response.json())
            .then(data => {
                setProgress(false);
                setTasks(data);
            }).catch(error => {
                setProgress(false);
                console.error("Error fetching data:", error);
            });
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <div className="App">
            {errorMessage && <p className="error">Error: {errorMessage}</p>}

            <input type={"text"}
                   onChange={(e) => {
                       setErrorMessage("");
                       setTitle(e.target.value);
                   }}
                   placeholder="Enter task title" />

            <button disabled={progress} onClick={() => sendData()}>Add Task</button>

            {tasks && tasks.length > 0 && tasks.map((task) => (
                <div key={task.id} className="task">
                    <h3>{task.title} - Status: {task.status ? "Completed" : "Pending"}</h3>
                </div>
            ))}
        </div>
    );
}