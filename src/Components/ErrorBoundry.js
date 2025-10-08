import { Component } from 'react';

class ErrorBoundry extends Component {
    constructor(props) {
        super(props);
        this.stste = {
            hasError: false
        }
    }

    componentDidCatch(error, info) {
        this.setState({ hasError: true })
    }

    render() {
        if(this.stste.hasError) {
            return <h1>Ooops. That is not good</h1>
        }
        return this.props.children
    }
}

export default ErrorBoundry;