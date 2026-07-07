import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatIconModule } from '@angular/material/icon';
import { CriarChamado } from 'src/app/models/Chamados/criarChamado'; // Importando o modelo com as propriedades
import { RouterModule } from '@angular/router';

interface Opcoes {
  value: string;
  viewValue: string;
  icon: string;
}

@Component({
  selector: 'app-cadastro-chamado',
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatCheckboxModule,
    RouterModule,
    MatIconModule],  
  templateUrl: './cadastro-chamado.component.html',
  styleUrl: './cadastro-chamado.component.scss'
})
export class CadastroChamadoComponent implements OnInit{
chamadoForm!:FormGroup;
@Output() onSubmitt = new EventEmitter<CriarChamado>();

  produto: Opcoes[] = [
    { value: '1', viewValue: 'Actyon Cob', icon: '' },
    { value: '2', viewValue: 'Portal de Negociacao Quite Rapido', icon: '' },
    { value: '3', viewValue: 'Actyon Web', icon: '' },
    { value: '4', viewValue: 'Servidor/Hospedagem', icon: '' },
    { value: '5', viewValue: 'WhatsActyon', icon: '' },
    { value: '6', viewValue: 'API', icon: '' },
    { value: '7', viewValue: 'Integração', icon: '' },
    { value: '8', viewValue: 'Comissão Parceira', icon: '' },
    { value: '10', viewValue: 'Encargos por Atraso', icon: '' }];

  produtoSelecionado = '';

  setor: Opcoes[] = [
    { value: 'S', viewValue: 'Suporte', icon: 'support_agent' },
    { value: 'D', viewValue: 'Diretoria', icon: '' },
    { value: 'F', viewValue: 'Financeiro', icon: 'account_balance' },
    { value: 'P', viewValue: 'Programador', icon: '' },
    { value: 'D', viewValue: '?', icon: '' }];

  setorSelecionado = '';

  ngOnInit(): void {
      this.chamadoForm = new FormGroup({
            cliente_Id: new FormControl(''),
            contrato_Id: new FormControl(''),
            usuario_Inclusao: new FormControl('JCA'),
            tipo: new FormControl(''),
            titulo: new FormControl('')
      });
  }

  onSubmit() {
    if (this.chamadoForm.valid) {
      const formValues = this.chamadoForm.value;
        const dadosParaEnviar = {
      ...formValues
    };
      console.log('Dados convertidos para envio:', dadosParaEnviar);
      this.onSubmitt.emit(dadosParaEnviar);
    } else {
      Object.keys(this.chamadoForm.controls).forEach(key => {
      this.chamadoForm.get(key)?.markAsTouched();
    });
    } 
}

limparCampos(){

}

}
